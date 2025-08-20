import { React } from 'react';
import { Header } from '../components/Header';

interface LayoutProps {
	children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = (props: LayoutProps) => {
	const { children } = props;
	return (
		<div className="min-h-screen flex flex-col">
			<Header />
			<main className="flex-1 container mx-auto p-6">{children}</main>
		</div>
	);
};
