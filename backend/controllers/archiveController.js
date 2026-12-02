import { randomUUID } from 'node:crypto';
import { mkdirSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';
import db from '../config/db.js';

const controllerDirectory = path.dirname(fileURLToPath(import.meta.url));
const uploadDirectory = path.resolve(controllerDirectory, '../uploads/archive');
mkdirSync(uploadDirectory, { recursive: true });

export const archiveUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (_req, file, callback) => {
      callback(null, `${randomUUID()}.pdf`);
    }
  }),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const isPdf = file.mimetype === 'application/pdf'
      && path.extname(file.originalname).toLowerCase() === '.pdf';
    callback(isPdf ? null : new Error('Only PDF files can be uploaded'), isPdf);
  }
});

let archiveInitialization;

const ensureArchiveTable = () => {
  if (!archiveInitialization) {
    archiveInitialization = db.execute(
      `CREATE TABLE IF NOT EXISTS archive_items (
         id VARCHAR(64) NOT NULL PRIMARY KEY,
         type ENUM('handbook', 'report') NOT NULL,
         title VARCHAR(255) NOT NULL,
         student_name VARCHAR(255) NULL,
         company VARCHAR(255) NULL,
         year SMALLINT UNSIGNED NOT NULL,
         \`package\` VARCHAR(100) NULL,
         description TEXT NULL,
         file_url VARCHAR(1000) NULL,
         created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
         updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
         INDEX archive_items_type_year (type, year)
       ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
    ).catch(error => {
      archiveInitialization = null;
      throw error;
    });
  }

  return archiveInitialization;
};

const getValidatedItem = (body, currentItem, fileUrl) => {
  const type = body.type || currentItem?.type;
  const year = Number(body.year);

  if (!['handbook', 'report'].includes(type)) {
    return { error: 'Select a valid archive item type' };
  }

  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    return { error: 'Enter a valid year' };
  }

  if (type === 'report') {
    const studentName = String(body.student_name || '').trim();
    const company = String(body.company || '').trim();

    if (!studentName || !company) {
      return { error: 'Student name and company are required for reports' };
    }

    return {
      item: {
        type,
        title: studentName,
        student_name: studentName,
        company,
        year,
        package: String(body.package || '').trim() || null,
        description: null,
        file_url: fileUrl
      }
    };
  }

  const title = String(body.title || '').trim();
  if (!title) {
    return { error: 'A handbook title is required' };
  }

  return {
    item: {
      type,
      title,
      student_name: null,
      company: null,
      year,
      package: null,
      description: String(body.description || '').trim() || null,
      file_url: fileUrl
    }
  };
};

const deleteUploadedFile = file => {
  if (!file) return;

  try {
    unlinkSync(file.path);
  } catch (error) {
    console.error('Archive upload cleanup error:', error);
  }
};

export const getArchiveItems = async (_req, res) => {
  try {
    await ensureArchiveTable();
    const [items] = await db.execute(
      `SELECT id, type, title, student_name, company, year, \`package\`,
              description, file_url
       FROM archive_items
       ORDER BY year DESC, title ASC`
    );
    return res.json({ success: true, items });
  } catch (error) {
    console.error('Archive list error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not retrieve archive items'
    });
  }
};

export const createArchiveItem = async (req, res) => {
  try {
    await ensureArchiveTable();
    const fileUrl = req.file ? `/archive-files/${req.file.filename}` : null;
    const { item, error } = getValidatedItem(req.body, null, fileUrl);

    if (error) {
      deleteUploadedFile(req.file);
      return res.status(400).json({ success: false, message: error });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Upload a PDF for this archive item'
      });
    }

    const id = randomUUID();
    await db.execute(
      `INSERT INTO archive_items
         (id, type, title, student_name, company, year, \`package\`, description, file_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        item.type,
        item.title,
        item.student_name,
        item.company,
        item.year,
        item.package,
        item.description,
        item.file_url
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'Archive item added successfully',
      item: { id, ...item }
    });
  } catch (error) {
    deleteUploadedFile(req.file);
    console.error('Archive creation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not add the archive item'
    });
  }
};

export const updateArchiveItem = async (req, res) => {
  try {
    await ensureArchiveTable();
    const [items] = await db.execute(
      'SELECT * FROM archive_items WHERE id = ?',
      [req.params.id]
    );

    if (!items.length) {
      deleteUploadedFile(req.file);
      return res.status(404).json({
        success: false,
        message: 'Archive item not found'
      });
    }

    const currentItem = items[0];
    const fileUrl = req.file
      ? `/archive-files/${req.file.filename}`
      : currentItem.file_url;
    const { item, error } = getValidatedItem(req.body, currentItem, fileUrl);

    if (error) {
      deleteUploadedFile(req.file);
      return res.status(400).json({ success: false, message: error });
    }

    await db.execute(
      `UPDATE archive_items
       SET type = ?, title = ?, student_name = ?, company = ?, year = ?,
           \`package\` = ?, description = ?, file_url = ?
       WHERE id = ?`,
      [
        item.type,
        item.title,
        item.student_name,
        item.company,
        item.year,
        item.package,
        item.description,
        item.file_url,
        req.params.id
      ]
    );

    return res.json({
      success: true,
      message: 'Archive item updated successfully',
      item: { id: req.params.id, ...item }
    });
  } catch (error) {
    deleteUploadedFile(req.file);
    console.error('Archive update error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not update the archive item'
    });
  }
};

export const deleteArchiveItem = async (req, res) => {
  try {
    await ensureArchiveTable();
    const [items] = await db.execute(
      'SELECT file_url FROM archive_items WHERE id = ?',
      [req.params.id]
    );

    if (!items.length) {
      return res.status(404).json({
        success: false,
        message: 'Archive item not found'
      });
    }

    await db.execute('DELETE FROM archive_items WHERE id = ?', [req.params.id]);

    const match = items[0].file_url?.match(/^\/archive-files\/([a-f0-9-]+\.pdf)$/i);
    if (match) {
      try {
        unlinkSync(path.join(uploadDirectory, match[1]));
      } catch (error) {
        if (error.code !== 'ENOENT') {
          console.error('Archive file deletion error:', error);
        }
      }
    }

    return res.json({
      success: true,
      message: 'Archive item deleted successfully'
    });
  } catch (error) {
    console.error('Archive deletion error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not delete the archive item'
    });
  }
};
