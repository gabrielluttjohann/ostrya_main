import React from "react";

/**
 * Props for the Contact component.
 * Defines the icon, label, linkHref, and linkText to be displayed.
 */
interface ContactProps {
  icon?: string;
  label: string;
  linkHref: string;
  linkText: string;
}

/**
 * Component responsible for rendering a contact item with an icon, label, and link.
 *
 * @param icon - The icon class for the contact item (optional).
 * @param label - The label text for the contact item.
 * @param linkHref - The URL for the contact link.
 * @param linkText - The text for the contact link.
 * @returns JSX.Element that represents a contact item.
 */
const Contact: React.FC<ContactProps> = ({
  icon = "",
  label,
  linkHref,
  linkText,
}) => {
  return (
    <ul>
      <li key={label}>
        <div className="call-box">
          <div className="d-inline-block">
            <i className={`${icon}`} />
          </div>
          <div className="text">
            <span>{label}</span>
            <strong>
              <a href={linkHref}>{linkText}</a>
            </strong>
          </div>
        </div>
      </li>
    </ul>
  );
};

export default Contact;
