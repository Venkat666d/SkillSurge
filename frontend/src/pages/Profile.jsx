import React from 'react'
import Avatar from '../3d/Avatar'
import BadgeShelf from '../3d/BadgeShelf'

export default function Profile() {
  return (
    <div className="min-h-screen bg-deepPurple text-white p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Profile</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-black/30 p-4 rounded">
          <h3 className="font-semibold mb-2">Avatar</h3>
          <Avatar />
        </div>
        <div className="bg-black/30 p-4 rounded">
          <h3 className="font-semibold mb-2">Badges</h3>
          <BadgeShelf />
        </div>
      </div>
      <div className="bg-black/30 p-4 rounded">Certificates (placeholder)</div>
    </div>
  )
}



