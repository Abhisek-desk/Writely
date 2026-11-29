"use client";

import React, { useState } from "react";

export default function Subscriptions() {
  const [emails] = useState([]);

  return (
    <div className="flex-1 p-4 sm:p-8 lg:p-12">
      <h1 className="text-2xl font-bold mb-2">Subscriptions</h1>
      <p className="text-gray-500 mb-8">
        Manage your newsletter subscribers.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div className="border border-gray-300 p-6">
          <p className="text-gray-500 mb-2">Total Subscribers</p>
          <h2 className="text-3xl font-bold">{emails.length}</h2>
        </div>

        <div className="border border-gray-300 p-6">
          <p className="text-gray-500 mb-2">Subscription Status</p>
          <h2 className="text-2xl font-bold">Active</h2>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-5">Subscriber List</h2>

      {emails.length === 0 ? (
        <div className="border border-gray-300 p-8 text-center">
          <p className="text-gray-500">No subscribers available yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-y border-gray-300">
                <th className="p-4">No.</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {emails.map((email, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{email}</td>
                  <td className="p-4 text-green-600">Active</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}