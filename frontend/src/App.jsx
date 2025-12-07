import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import ExpensesList from './pages/ExpensesList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="expenses" element={<ExpensesList />} />
          <Route path="add" element={<AddExpense />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
