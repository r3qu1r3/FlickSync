import { useChatStore } from '../store/useChatStore.js';
import MainContainer from '../components/containers/MainContainer';
import ProfileContainer from "../components/containers/ProfileContainer.jsx";
import Sidebar from '../components/widgets/Sidebar.jsx';

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar Column */}
      <div className="bg-base-200"> {/* Adjust width here */}
        <Sidebar />
      </div>
    
      <MainContainer/>
    </div>
  );
};

export default HomePage;
