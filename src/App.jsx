import Header from "./components/Layout/Header";
import SearchBar from "./components/layout/SearchBar";
import FolderTabs from "./components/Folders/FolderTabs";
import Sidebar from "./components/layout/Sidebar";
export default function App() {
  return (
    <div>
      <Header />
      <SearchBar />
      <FolderTabs />
      <Sidebar />
    </div>
  );
}