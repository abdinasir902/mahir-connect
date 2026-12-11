import { useState } from "react";
import {
  Home,
  Compass,
  MessageCircle,
  Bell,
  Bookmark,
  Settings,
  Plus,
  Search,
  Heart,
  MessageSquare,
  Send,
  Image,
  MoreHorizontal,
  Users,
  Sparkles,
  X,
} from "lucide-react";

type Post = {
  id: number;
  name: string;
  username: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  liked: boolean;
  initials: string;
  color: string;
};

const initialPosts: Post[] = [
  {
    id: 1,
    name: "Alex Morgan",
    username: "alexmorgan",
    time: "15 minutes ago",
    content:
      "Great things are built one step at a time. Keep learning, keep creating, and never stop believing in your potential! 🚀",
    likes: 128,
    comments: 24,
    liked: false,
    initials: "AM",
    color: "bg-purple-600",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    username: "sarahjohnson",
    time: "1 hour ago",
    content:
      "Just finished working on my new project. There is something special about turning an idea into something real. 💻✨",
    likes: 86,
    comments: 17,
    liked: false,
    initials: "SJ",
    color: "bg-pink-600",
  },
  {
    id: 3,
    name: "David Kim",
    username: "davidkim",
    time: "3 hours ago",
    content:
      "What is one skill you are currently learning? Let's inspire each other and grow together!",
    likes: 54,
    comments: 12,
    liked: false,
    initials: "DK",
    color: "bg-blue-600",
  },
];

const menuItems = [
  { label: "Home", icon: Home },
  { label: "Explore", icon: Compass },
  { label: "Messages", icon: MessageCircle },
  { label: "Notifications", icon: Bell },
  { label: "Bookmarks", icon: Bookmark },
  { label: "Settings", icon: Settings },
];

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [activePage, setActivePage] = useState("Home");
  const [showComposer, setShowComposer] = useState(false);
  const [newPost, setNewPost] = useState("");
  const [search, setSearch] = useState("");

  const toggleLike = (id: number) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  };

  const publishPost = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: Date.now(),
      name: "Your Name",
      username: "youraccount",
      time: "Just now",
      content: newPost.trim(),
      likes: 0,
      comments: 0,
      liked: false,
      initials: "YN",
      color: "bg-orange-600",
    };

    setPosts((current) => [post, ...current]);
    setNewPost("");
    setShowComposer(false);
    setActivePage("Home");
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.content.toLowerCase().includes(search.toLowerCase()) ||
      post.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#080d18] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080d18]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-600">
              <Users size={22} />
            </div>
            <span className="text-xl font-black tracking-tight">
              MAHIR<span className="text-orange-500">CONNECT</span>
            </span>
          </div>

          <div className="hidden w-full max-w-md items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 md:flex">
            <Search size={18} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts and people..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActivePage("Notifications")}
              className="relative rounded-xl bg-white/5 p-2.5 hover:bg-white/10"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 font-bold">
              YN
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-5 py-7 lg:grid-cols-[230px_minmax(0,1fr)_290px]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-lg font-bold">
                  YN
                </div>
                <div>
                  <p className="font-bold">Your Name</p>
                  <p className="text-xs text-slate-500">@youraccount</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-center">
                <div>
                  <p className="font-bold">128</p>
                  <p className="text-xs text-slate-500">Followers</p>
                </div>
                <div>
                  <p className="font-bold">96</p>
                  <p className="text-xs text-slate-500">Following</p>
                </div>
              </div>
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActivePage(item.label)}
                    className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      activePage === item.label
                        ? "bg-orange-500/15 text-orange-400"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={20} />
                    {item.label}
                    {item.label === "Notifications" && (
                      <span className="ml-auto rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">
                        3
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => setShowComposer(true)}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 py-3 font-bold shadow-lg shadow-orange-950/30 transition hover:opacity-90"
            >
              <Plus size={20} />
              Create Post
            </button>

            <p className="mt-8 text-xs text-slate-600">
              © 2026 MAHIR CONNECT
              <br />
              Connect. Share. Grow.
            </p>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-6">
            <p className="text-sm font-medium text-orange-400">
              YOUR COMMUNITY
            </p>
            <h1 className="mt-1 text-3xl font-black">{activePage}</h1>
            <p className="mt-1 text-sm text-slate-400">
              Connect with people and share what matters.
            </p>
          </div>

          {activePage === "Home" ? (
            <>
              <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-600 font-bold">
                    YN
                  </div>
                  <button
                    onClick={() => setShowComposer(true)}
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-400 hover:bg-white/10"
                  >
                    What's on your mind?
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <button
                    onClick={() => setShowComposer(true)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-orange-400"
                  >
                    <Image size={19} />
                    Photo
                  </button>
                  <button
                    onClick={() => setShowComposer(true)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-orange-400"
                  >
                    <Sparkles size={19} />
                    Share an idea
                  </button>
                  <button
                    onClick={() => setShowComposer(true)}
                    className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600"
                  >
                    Post
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-full ${post.color} font-bold`}
                        >
                          {post.initials}
                        </div>
                        <div>
                          <p className="font-bold">{post.name}</p>
                          <p className="text-xs text-slate-500">
                            @{post.username} · {post.time}
                          </p>
                        </div>
                      </div>
                      <button
                        className="rounded-lg p-2 text-slate-500 hover:bg-white/10 hover:text-white"
                        aria-label="More post options"
                      >
                        <MoreHorizontal size={21} />
                      </button>
                    </div>

                    <p className="my-5 whitespace-pre-wrap text-sm leading-7 text-slate-200">
                      {post.content}
                    </p>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500">
                      <span>{post.likes} likes</span>
                      <span>{post.comments} comments</span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm transition hover:bg-white/10 ${
                          post.liked ? "text-orange-400" : "text-slate-400"
                        }`}
                      >
                        <Heart
                          size={18}
                          fill={post.liked ? "currentColor" : "none"}
                        />
                        Like
                      </button>
                      <button className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm text-slate-400 hover:bg-white/10">
                        <MessageSquare size={18} />
                        Comment
                      </button>
                      <button className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm text-slate-400 hover:bg-white/10">
                        <Send size={18} />
                        Share
                      </button>
                    </div>
                  </article>
                ))}

                {filteredPosts.length === 0 && (
                  <p className="rounded-xl border border-white/10 p-6 text-center text-slate-400">
                    No matching posts found.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                {activePage === "Explore" && <Compass size={27} />}
                {activePage === "Messages" && <MessageCircle size={27} />}
                {activePage === "Notifications" && <Bell size={27} />}
                {activePage === "Bookmarks" && <Bookmark size={27} />}
                {activePage === "Settings" && <Settings size={27} />}
              </div>
              <h2 className="text-xl font-bold">{activePage}</h2>
              <p className="mt-2 text-sm text-slate-400">
                This section is coming soon. We're building it step by step!
              </p>
              <button
                onClick={() => setActivePage("Home")}
                className="mt-5 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold hover:bg-orange-600"
              >
                Back to Home
              </button>
            </div>
          )}
        </main>

        <aside className="hidden space-y-5 xl:block">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">People to follow</h2>
              <button className="text-xs font-semibold text-orange-400">
                See all
              </button>
            </div>
            {[
              ["MK", "Michael King", "@michael", "bg-blue-600"],
              ["EW", "Emily Wilson", "@emilyw", "bg-pink-600"],
              ["JO", "James Oliver", "@jameso", "bg-green-600"],
            ].map(([initials, name, username, color]) => (
              <div key={username} className="mb-4 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${color} text-sm font-bold`}
                >
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{name}</p>
                  <p className="text-xs text-slate-500">{username}</p>
                </div>
                <button className="rounded-lg border border-orange-500/40 px-3 py-1.5 text-xs font-bold text-orange-400 hover:bg-orange-500 hover:text-white">
                  Follow
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-pink-600/10 p-5">
            <Sparkles className="mb-3 text-orange-400" size={24} />
            <h2 className="font-bold">Welcome to Mahir Connect</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              A community to connect, share ideas, make friends, and grow
              together.
            </p>
          </div>

          <div className="text-xs leading-6 text-slate-600">
            About · Privacy · Terms · Help
            <br />
            Made with care by MAHIR CONNECT.
          </div>
        </aside>
      </div>

      {showComposer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Create a post</h2>
              <button
                onClick={() => setShowComposer(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600 font-bold">
                YN
              </div>
              <div>
                <p className="font-bold">Your Name</p>
                <p className="text-xs text-slate-500">Public post</p>
              </div>
            </div>

            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What would you like to share?"
              rows={6}
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-sm outline-none placeholder:text-slate-500 focus:border-orange-500"
            />

            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Share your thoughts with the community.
              </span>
              <button
                onClick={publishPost}
                disabled={!newPost.trim()}
                className="rounded-xl bg-orange-500 px-6 py-2.5 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowComposer(true)}
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl shadow-orange-950/40 hover:bg-orange-600 lg:hidden"
        aria-label="Create post"
      >
        <Plus size={26} />
      </button>
    </div>
  );
}

export default App;