import NotificationCard from '../../components/NotificationCard';
import { notifications } from '../../constants/notificationsData';

export default function NotificationsPage() {
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-semibold">Notifications</h3>
        {unreadCount > 0 && (
          <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full">
            {unreadCount} new
          </span>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            profileSrc={notification.profileSrc}
            profileAlt={notification.profileAlt}
            title={notification.title}    
            content={notification.content}
            timestamp={notification.timestamp}
            isRead={notification.isRead}
            href={notification.href}
          />
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No notifications yet.</p>
        </div>
      )}
    </div>
  );
}
