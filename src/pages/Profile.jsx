import React from "react";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileCard from "../components/cards/ProfileCard";
import ProfileMenuItem from "../components/ProfileMenuItem";

export default function Profile() {
  return (
    <div style={{ minHeight: "100vh", background: "#847b64ff" }}>
      <ProfileHeader />
      <div style={{ padding: 16, marginTop: -60 }}>
        <ProfileCard />
        <ProfileMenuItem
          icon="⚙️"
          title="Profile Settings"
          subtitle="Update and modify your profile"
        />

        <ProfileMenuItem
          icon="🔒"
          title="Privacy"
          subtitle="Change your password"
        />

        <ProfileMenuItem
          icon="🔔"
          title="Notifications"
          subtitle="Change notification settings"
        />
        <ProfileMenuItem
          icon="💼"
          title="Themes"
          subtitle="Update and modify your theme"
        />

        <ProfileMenuItem
          icon="🗝️"
          title="ID"
          subtitle="Change or Close ID"
        />

        <ProfileMenuItem
          icon="🚪"
          title="Logout"
          subtitle="Change notification settings"
        />
    </div>
    </div>
  );
}
