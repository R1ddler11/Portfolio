import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import StaggeredMenu from './StaggeredMenu';

const navItems = [
    { label: 'Home', ariaLabel: 'Go to the beginning', link: '#home' },
    { label: 'About', ariaLabel: 'Read the origin story', link: '#about' },
    { label: 'Projects', ariaLabel: 'View projects', link: '#projects' },
    { label: 'Products', ariaLabel: 'View products', link: '#products' },
    {
        label: 'Proof',
        ariaLabel: 'View certificates',
        link: '#certificates',
    },
    { label: 'Contact', ariaLabel: 'Contact Alfarez', link: '#contact' },
];

const socialItems = [
    { label: 'GitHub', link: 'https://github.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' },
    { label: 'Instagram', link: 'https://instagram.com' },
];

export default function Navigation() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        // Animated portfolio navigation
        <StaggeredMenu
            accentColor="#404040"
            changeMenuColorOnOpen={true}
            closeOnClickAway={true}
            colors={['#111111', '#d4d4d4']}
            displayItemNumbering={true}
            displaySocials={true}
            isFixed={true}
            items={navItems}
            logoUrl="/alfarez-logo.svg"
            menuButtonColor="#111111"
            openMenuButtonColor="#111111"
            position="right"
            socialItems={socialItems}
        />,
        document.body,
    );
}
