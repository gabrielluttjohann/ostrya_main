import React from "react";

/**
 * Props for the SocialMedia component.
 * Defines the href, title, and icon for the social media link.
 */
interface SocialMediaProps {
  href?: string;
  title?: string;
  icon?: string;
}

/**
 * Component responsible for rendering a social media link with an icon.
 *
 * @param href - The URL of the social media profile (optional, defaults to an empty string).
 * @param title - The title or tooltip text for the link (optional, defaults to an empty string).
 * @param icon - The CSS class for the icon (optional, defaults to an empty string).
 * @returns JSX.Element that represents a social media link with an icon.
 */
const SocialMedia: React.FC<SocialMediaProps> = ({
  href = "",
  title = "",
  icon = "",
}) => {
  return (
    <a href={href} title={title} rel="noopener noreferrer" target="_blank">
      <i className={icon} />
    </a>
  );
};

export default SocialMedia;
