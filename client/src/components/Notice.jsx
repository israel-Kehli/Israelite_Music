import { Link } from "react-router-dom";

// Full-width message for gated or empty admin screens.
const Notice = ({ title, text, to, action }) => (
  <div className="mx-auto max-w-md py-24 text-center">
    <h1 className="text-3xl font-extrabold">{title}</h1>
    {text && <p className="mt-3 text-mute">{text}</p>}
    {to && (
      <Link to={to} className="btn btn-primary mt-6">
        {action}
      </Link>
    )}
  </div>
);

export default Notice;
