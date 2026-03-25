import QuickActionButton from './QuickActionButton';
import { FiUsers, FiLogOut, FiSettings } from 'react-icons/fi';

const QuickActionButtonExample: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <QuickActionButton
        icon={<FiUsers className="h-6 w-6" />}
        name="Our Team"
        src="/team"
        variant="orange"
      />
      
      <QuickActionButton
        icon={<FiLogOut className="h-6 w-6" />}
        name="Sign Out"
        src="/logout"
        variant="red"
      />
      
      <QuickActionButton
        icon={<FiSettings className="h-6 w-6" />}
        name="Settings"
        src="/settings"
        variant="blue"
      />
    </div>
  );
};

export default QuickActionButtonExample;