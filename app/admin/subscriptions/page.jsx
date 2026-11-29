"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Subscriptions() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const response = await fetch("/api/email");
        const result = await response.json();

        if (result.success) {
          setEmails(result.emails || []);
        } else {
          toast.error(result.msg || "Failed to fetch subscribers");
        }
      } catch (error) {
        console.error("Failed to fetch subscribers:", error);
        toast.error("Failed to fetch subscribers");
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, []);

  const deleteEmail = async (id) => {
    if (!confirm("Are you sure you want to delete this subscriber?")) {
      return;
    }

    try {
      setDeleting(id);

      const response = await fetch(`/api/email?id=${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        setEmails((prev) => prev.filter((email) => email._id !== id));
        toast.success(result.msg || "Subscriber deleted successfully");
      } else {
        toast.error(result.msg || "Failed to delete subscriber");
      }
    } catch (error) {
      console.error("Delete subscriber error:", error);
      toast.error("Failed to delete subscriber");
    } finally {
      setDeleting(null);
    }
  };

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

      {loading ? (
        <p className="text-gray-500">Loading subscribers...</p>
      ) : emails.length === 0 ? (
        <div className="border border-gray-300 p-8 text-center">
          <p className="text-gray-500">No subscribers available yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-y border-gray-300">
                <th className="p-4">No.</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {emails.map((email, index) => (
                <tr key={email._id} className="border-b border-gray-200">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{email.email}</td>
                  <td className="p-4">
                    {email.date
                      ? new Date(email.date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="p-4 text-green-600">Active</td>
                  <td className="p-4">
                    <button
                      onClick={() => deleteEmail(email._id)}
                      disabled={deleting === email._id}
                      className="text-red-500 hover:text-red-700 text-2xl font-bold disabled:opacity-50"
                      title="Delete subscriber"
                    >
                      {deleting === email._id ? "..." : "×"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}