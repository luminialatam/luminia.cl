import React from 'react';

interface Crumb {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  crumbs: Crumb[];
  className?: string;
}

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path?: string) => {
    e.preventDefault();
    if (path) {
      const navigateEvent = new CustomEvent('navigate', { detail: { path } });
      window.dispatchEvent(navigateEvent);
    }
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ crumbs, className = '' }) => {
  return (
    <div className={className}>
      <p className="text-sm text-gray-500 uppercase tracking-wider">
        {crumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            {crumb.path ? (
              <a href={crumb.path} onClick={(e) => handleNavClick(e, crumb.path)} className="hover:text-black transition-colors">
                {crumb.label}
              </a>
            ) : (
              <span>{crumb.label}</span>
            )}
            {index < crumbs.length - 1 && <span className="mx-2">/</span>}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
};

export default Breadcrumb;
