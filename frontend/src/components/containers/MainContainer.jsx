import NoSelectedContainer from "./NoSelectedContainer.jsx";
import ChatContainer from "./ChatContainer.jsx";
import SocialContainer from './SocialContainer.jsx';
import TorrentStreamerContainer from './TorrentStreamerContainer.jsx'

import { useContainerStore } from "../../store/useContainerStore.js";

const MainContainer = () => {
    const { currentContainer } = useContainerStore();

    return (
      <div className="w-full">
        {
            currentContainer === "NoSelectedContainer" && <NoSelectedContainer/> || 
            currentContainer === "ChatContainer" && <ChatContainer /> ||
            currentContainer === "SocialContainer" && <SocialContainer /> ||
            currentContainer === "TorrentStreamerContainer" && <TorrentStreamerContainer />
        }
      </div>
    );
};
  
export default MainContainer;
  