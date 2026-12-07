import db from '../config/db.js';

// Get published events
export const getEvents = async (req, res) => {
  try {
    const [events] = await db.execute(
      `SELECT
         e.*,
         u.full_name AS created_by_name,
         (
           SELECT COUNT(*)
           FROM registrations r
           WHERE r.event_id = e.id
           AND r.status = 'registered'
         ) AS registered_count
       FROM events e
       JOIN users u ON e.created_by = u.id
       WHERE e.status = 'published'
       ORDER BY e.event_date ASC`
    );

    res.json({ success: true, events });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not retrieve events'
    });
  }
};

// Admins and coordinators need to manage drafts as well as published events.
export const getManageEvents = async (req, res) => {
  try {
    const [events] = await db.execute(
      `SELECT
         e.*,
         u.full_name AS created_by_name,
         (
           SELECT COUNT(*)
           FROM registrations r
           WHERE r.event_id = e.id
           AND r.status = 'registered'
         ) AS registered_count
       FROM events e
       JOIN users u ON e.created_by = u.id
       ORDER BY e.event_date ASC`
    );

    res.json({ success: true, events });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not retrieve events for management'
    });
  }
};

// Create event
export const createEvent = async (req, res) => {
  try {
    const {
      title, wing, description, venue, event_date,
      start_time, end_time, registration_deadline, capacity
    } = req.body;

    const allowedWings = ['aptitude', 'personality', 'technical', 'interview'];
    if (!allowedWings.includes(wing)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid event wing'
      });
    }

    if (!title || !venue || !event_date || !start_time ||
        !end_time || !registration_deadline || capacity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required event details'
      });
    }

    if (!Number.isInteger(Number(capacity)) || Number(capacity) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Capacity must be a positive whole number'
      });
    }

    const [result] = await db.execute(
      `INSERT INTO events
       (title, wing, description, venue, event_date, start_time,
        end_time, registration_deadline, capacity, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?)`,
      [
        title.trim(), wing, description || null, venue.trim(),
        event_date, start_time, end_time,
        registration_deadline, Number(capacity), req.user.id
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Event created as draft',
      eventId: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not create event'
    });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: 'Invalid event ID'
    })
  }
  try {
    if (req.user.role === 'coordinator') {
      const [[event]] = await db.execute(
        'SELECT created_by FROM events WHERE id = ?',
        [id]
      );
      if (!event) {
        return res.status(404).json({ success: false, message: 'Event not found' });
      }
      if (Number(event.created_by) !== Number(req.user.id)) {
        return res.status(403).json({
          success: false,
          message: 'You can only edit or delete events you created'
        });
      }
    }
    const {
      title, wing, description, venue, event_date,
      start_time, end_time, registration_deadline, capacity
    } = req.body;

    const allowedWings = ['aptitude', 'personality', 'technical', 'interview'];
    if (!allowedWings.includes(wing)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid event wing'
      });
    }

    if (!title || !venue || !event_date || !start_time ||
        !end_time || !registration_deadline || capacity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'All required event details must be provided'
      });
    }

    if (!Number.isInteger(Number(capacity)) || Number(capacity) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid capacity'
      });
    }

    const [result] = await db.execute(
      `UPDATE events
       SET title=?, wing=?, description=?, venue=?, event_date=?,
           start_time=?, end_time=?, registration_deadline=?, capacity=?
       WHERE id=? AND status IN ('draft', 'published')`,
      [
        title.trim(), wing, description || null, venue.trim(),
        event_date, start_time, end_time,
        registration_deadline, Number(capacity), id
      ]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: 'Event not found or cannot be edited'
      });
    }

    res.json({ success: true, message: 'Event updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not update event'
    });
  }
};

// Change event status
export const updateEventStatus = async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: 'Invalid event ID'
    })
  }
  try {
    const { status } = req.body;
    const allowedStatuses = ['draft', 'published', 'cancelled', 'completed'];

    if (req.user.role === 'coordinator' && status !== 'published') {
      return res.status(403).json({
        success: false,
        message: 'Coordinators can only publish events'
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid event status'
      });
    }

    const [result] = await db.execute(
      'UPDATE events SET status=? WHERE id=?',
      [status, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({ success: true, message: 'Event status updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Could not update event status'
    });
  }
};

// Delete event
export const deleteEvent = async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: 'Invalid event ID'
    })
  }

  let connection;
  try {
    if (req.user.role === 'coordinator') {
      const [[event]] = await db.execute(
        'SELECT created_by FROM events WHERE id = ?',
        [id]
      );
      if (!event) {
        return res.status(404).json({ success: false, message: 'Event not found' });
      }
      if (Number(event.created_by) !== Number(req.user.id)) {
        return res.status(403).json({
          success: false,
          message: 'You can only delete events you created'
        });
      }
    }

    connection = await db.getConnection();
    await connection.beginTransaction();

    const [events] = await connection.execute(
      'SELECT id FROM events WHERE id = ? FOR UPDATE',
      [id]  // ← use the same id variable throughout
    );

    if (!events.length) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    await connection.execute(
      `DELETE a FROM attendance a
       INNER JOIN registrations r ON r.id = a.registration_id
       WHERE r.event_id = ?`,
      [id]
    );
    await connection.execute(
      'DELETE FROM registrations WHERE event_id = ?',
      [id]
    );
    await connection.execute(
      'DELETE FROM events WHERE id = ?',
      [id]
    );

    await connection.commit();
    return res.json({
      success: true,
      message: 'Event and its registrations were deleted successfully'
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Could not delete the event'
    });
  } finally {
    if (connection) connection.release();
  }
};

// Register for event
export const registerForEvent = async (req, res) => {
  const id = Number(req.params.id)
  if (req.user.role !== 'student') {
    return res.status(403).json({
      success: false,
      message: 'Only students can register for events'
    })
  }
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: 'Invalid event ID'
    })
  }
  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // Lock the event row so concurrent registrations are serialised
    const [[event]] = await connection.execute(
      `SELECT id, capacity, status, registration_deadline
       FROM events
       WHERE id = ?
       FOR UPDATE`,
      [req.params.id]
    );

    if (!event) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    if (event.status !== 'published') {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'This event is not open for registration'
      });
    }

    if (new Date() > new Date(event.registration_deadline)) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Registration deadline has passed'
      });
    }

    // Check for existing registration
    const [[existing]] = await connection.execute(
      `SELECT id FROM registrations
       WHERE event_id = ? AND usn = ?`,
      [req.params.id, req.user.usn]
    );

    if (existing) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    // Count confirmed registrations — runs after the lock so the
    // number is guaranteed fresh and no other transaction can
    // insert between this read and the insert below
    const [[{ count }]] = await connection.execute(
      `SELECT COUNT(*) AS count
       FROM registrations
       WHERE event_id = ? AND status = 'registered'`,
      [req.params.id]
    );

    if (count >= event.capacity) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: 'Sorry, this event is now full'
      });
    }

    await connection.execute(
      `INSERT INTO registrations (event_id, usn, status)
       VALUES (?, ?, 'registered')`,
      [req.params.id, req.user.usn]
    );

    await connection.commit();
    return res.status(201).json({
      success: true,
      message: 'You have been successfully registered for this event'
    });
  } catch (error) {
    if (connection) await connection.rollback();

    // Unique constraint violation — duplicate registration
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Could not complete registration'
    });
  } finally {
    if (connection) connection.release();
  }
};