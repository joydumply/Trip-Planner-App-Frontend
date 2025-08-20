import './App.css';
import { Header } from './components/Header';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Trips from './pages/Trips';

function App() {
	return (
		<>
			<Router>
				<Layout>
					<Routes>
						<Route
							path="/"
							element={<h1>Home Page</h1>}
						/>
						<Route
							path="/trips"
							element={<Trips />}
						/>
						<Route
							path="/about"
							element={<h1>About Page</h1>}
						/>
					</Routes>
				</Layout>
			</Router>
		</>
	);
}

export default App;
