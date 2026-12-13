import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';
import { ClubFilters } from '../components/ClubFilters';
import '../styles/app.css';

export default function App() {
  return (
    <div className="app">
      <h1>⚽ Футбольні клуби</h1>

      <ClubForm />

      <ClubFilters />

      <ClubList />
    </div>
  );
}
