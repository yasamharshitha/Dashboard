import React from "react";
import { Mail, Building2 } from "lucide-react";

function UserCard({ user }) {
  console.log("Rendering:", user.name);

  return (
    <div className="card">
      <h3>{user.name}</h3>

      <p>
        <Mail size={18} />
        {user.email}
      </p>

      <p>
        <Building2 size={18} />
        {user.company.name}
      </p>
    </div>
  );
}

export default React.memo(UserCard);