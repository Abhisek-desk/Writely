"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Admin() {
  const [blogs, setBlogs] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [blogResponse, emailResponse] = await Promise.all([
          fetch("/api/blog"),
          fetch("/api/email"),
        ]);

        const blogData = await blogResponse.json();
        const emailData = await emailResponse.json();

        if (blogData.success && Array.isArray(blogData.blogs)) {
          setBlogs(blogData.blogs);
        }

        if (emailData.success) {
          setSubscribers(
            emailData.emails || emailData.subscribers || []
          );
        }
      } catch (error) {
        console.error("Dashboard data error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const categories = ["Technology", "Startup", "Lifestyle"];

  const categoryStats = categories.map((category) => ({
    name: category,
    count: blogs.filter(
      (blog) => blog.category?.toLowerCase() === category.toLowerCase()
    ).length,
  }));

  const totalCategories = categoryStats.reduce(
    (total, item) => total + item.count,
    0
  );

  const recentBlogs = [...blogs]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 5);

  const stats = [
    {
      title: "Total Blogs",
      value: blogs.length,
      icon: "📝",
      description: "All published articles",
      color: "bg-blue-50",
    },
    {
      title: "Subscribers",
      value: subscribers.length,
      icon: "📧",
      description: "Newsletter subscribers",
      color: "bg-purple-50",
    },
    {
      title: "Categories",
      value: new Set(blogs.map((blog) => blog.category).filter(Boolean)).size,
      icon: "📂",
      description: "Active blog categories",
      color: "bg-orange-50",
    },
    {
      title: "Latest Blog",
      value: blogs.length
        ? "Published"
        : "No blogs",
      icon: "🚀",
      description: "Your publishing activity",
      color: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">

      {/* Welcome Section */}
      <div className="bg-black text-white rounded-2xl p-6 sm:p-10">
        <p className="text-gray-300 text-sm mb-3">
          WRITELY ADMINISTRATION
        </p>

        <h1 className="text-2xl sm:text-4xl font-bold mb-3">
          Welcome to Writely Dashboard 👋
        </h1>

        <p className="text-gray-300 max-w-xl text-sm sm:text-base">
          Manage your articles, monitor subscribers and keep your blogging
          platform growing from one place.
        </p>

        <Link
          href="/admin/addProduct"
          className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          + Create New Blog
        </Link>
      </div>

      {/* Statistics */}
      <section>
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold">Overview</h2>
            <p className="text-gray-500 text-sm mt-1">
              Your website at a glance
            </p>
          </div>

          <span className="text-xs text-green-600 bg-green-50 px-3 py-2 rounded-full">
            ● Dashboard
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm font-medium">
                  {stat.title}
                </p>

                <div className={`${stat.color} p-3 rounded-xl text-xl`}>
                  {stat.icon}
                </div>
              </div>

              <h3 className="text-3xl font-bold mt-5">
                {loading ? "..." : stat.value}
              </h3>

              <p className="text-xs text-gray-400 mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Blogs */}
        <section className="xl:col-span-2 bg-white border border-gray-200 rounded-xl p-5 sm:p-6">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold">Recent Blogs</h2>
              <p className="text-sm text-gray-500 mt-1">
                Your latest published articles
              </p>
            </div>

            <Link
              href="/admin/blogList"
              className="text-sm font-semibold hover:underline"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-500 py-8">Loading blogs...</p>
          ) : recentBlogs.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-4xl mb-3">📝</p>
              <p className="font-medium">No blogs published yet</p>
              <Link
                href="/admin/addProduct"
                className="text-blue-600 text-sm mt-3 inline-block"
              >
                Create your first blog →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentBlogs.map((blog) => (
                <div
                  key={blog._id}
                  className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0"
                >
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      📝
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2">
                      {blog.author || "Unknown Author"} ·{" "}
                      {blog.date
                        ? new Date(blog.date).toLocaleDateString()
                        : "No date"}
                    </p>

                    <span className="inline-block text-xs bg-gray-100 px-2 py-1 rounded mt-2">
                      {blog.category || "Uncategorized"}
                    </span>
                  </div>

                  <Link
                    href={`/blogs/${blog._id}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Category Analytics */}
        <section className="bg-white border border-gray-200 rounded-xl p-6">

          <h2 className="text-xl font-bold">Blog Categories</h2>

          <p className="text-sm text-gray-500 mt-1 mb-8">
            Article distribution
          </p>

          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : totalCategories === 0 ? (
            <p className="text-gray-500 text-sm py-6">
              No category data available yet.
            </p>
          ) : (
            <div className="space-y-7">
              {categoryStats.map((item) => {
                const percentage = Math.round(
                  (item.count / totalCategories) * 100
                );

                return (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500">
                        {item.count} blogs
                      </span>
                    </div>

                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-black rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <p className="text-xs text-gray-400 mt-1">
                      {percentage}% of categorized blogs
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <Link
            href="/admin/blogList"
            className="block text-center border border-black rounded-lg py-3 mt-8 text-sm font-semibold hover:bg-black hover:text-white transition"
          >
            Manage Categories & Blogs
          </Link>
        </section>
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="text-xl font-bold mb-5">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

          <Link
            href="/admin/addProduct"
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-3xl">✍️</span>
            <h3 className="font-bold mt-4">Write a Blog</h3>
            <p className="text-sm text-gray-500 mt-2">
              Create and publish a new article.
            </p>
          </Link>

          <Link
            href="/admin/blogList"
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-3xl">📚</span>
            <h3 className="font-bold mt-4">Manage Blogs</h3>
            <p className="text-sm text-gray-500 mt-2">
              View and manage your published articles.
            </p>
          </Link>

          <Link
            href="/admin/subscriptions"
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-3xl">📩</span>
            <h3 className="font-bold mt-4">Subscribers</h3>
            <p className="text-sm text-gray-500 mt-2">
              View your newsletter subscribers.
            </p>
          </Link>

        </div>
      </section>

      {/* Footer */}
      <div className="border-t border-gray-200 pt-6 pb-2 flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-400">
        <p>© 2026 Writely. All rights reserved.</p>
        <p>Made for writers and readers.</p>
      </div>

    </div>
  );
}