// Add a notification for a user
export const addNotification = (userId, message, type = 'info') => {
  const notifications = JSON.parse(localStorage.getItem(`notifications-${userId}`) || '[]');
  
  const newNotification = {
    id: Date.now().toString(),
    message,
    type, // 'info', 'success', 'warning', 'error'
    read: false,
    timestamp: new Date().toISOString()
  };

  const updated = [newNotification, ...notifications];
  localStorage.setItem(`notifications-${userId}`, JSON.stringify(updated));
  
  return newNotification;
};

// Generate automatic notifications for common events
export const notifyWebinarRegistration = (userId, webinarTitle) => {
  addNotification(
    userId,
    `You've successfully registered for "${webinarTitle}"`,
    'success'
  );
};

export const notifyWebinarCancellation = (userId, webinarTitle) => {
  addNotification(
    userId,
    `Your registration for "${webinarTitle}" has been cancelled`,
    'info'
  );
};

export const notifyWebinarReminder = (userId, webinarTitle, timeLeft) => {
  addNotification(
    userId,
    `Reminder: "${webinarTitle}" starts ${timeLeft}`,
    'warning'
  );
};

export const notifyWebinarStarting = (userId, webinarTitle) => {
  addNotification(
    userId,
    `"${webinarTitle}" is starting now! Join the session.`,
    'info'
  );
};

export const notifyWebinarCompleted = (userId, webinarTitle) => {
  addNotification(
    userId,
    `"${webinarTitle}" has ended. Your certificate is ready!`,
    'success'
  );
};

export const notifyNewWebinar = (userId, category) => {
  addNotification(
    userId,
    `New webinar available in ${category}! Check it out.`,
    'info'
  );
};

export const notifyApprovalRequired = (adminId, userName, webinarTitle) => {
  addNotification(
    adminId,
    `${userName} requested to join "${webinarTitle}" - Approval needed`,
    'warning'
  );
};

export const notifyApprovalGranted = (userId, webinarTitle) => {
  addNotification(
    userId,
    `Your request to join "${webinarTitle}" has been approved!`,
    'success'
  );
};

export const notifyApprovalDenied = (userId, webinarTitle) => {
  addNotification(
    userId,
    `Your request to join "${webinarTitle}" was not approved`,
    'error'
  );
};

// Get unread count
export const getUnreadCount = (userId) => {
  const notifications = JSON.parse(localStorage.getItem(`notifications-${userId}`) || '[]');
  return notifications.filter(n => !n.read).length;
};

// Clear old notifications (older than 30 days)
export const cleanOldNotifications = (userId) => {
  const notifications = JSON.parse(localStorage.getItem(`notifications-${userId}`) || '[]');
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const filtered = notifications.filter(n => new Date(n.timestamp) > thirtyDaysAgo);
  localStorage.setItem(`notifications-${userId}`, JSON.stringify(filtered));
  
  return filtered.length;
};
