import { Link, NavLink } from 'react-router-dom';

export const Header: React.FC = () => {
	return (
		<header className="bg-white shadow-md">
			<div className="container mx-auto flex justify-between items-center py-4 px-6">
				<Link
					to="/"
					className="text-2xl font-bold text-blue-600"
				>
					Trip Planner
				</Link>

				<nav className="flex gap-4">
					<NavLink
						to="/"
						className={({ isActive }) =>
							isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
						}
					>
						Home
					</NavLink>
					<NavLink
						to="/trips"
						className={({ isActive }) =>
							isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
						}
					>
						Trips
					</NavLink>
					<NavLink
						to="/about"
						className={({ isActive }) =>
							isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
						}
					>
						About
					</NavLink>
				</nav>

				<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
					Login
				</button>
			</div>
		</header>
	);
};
