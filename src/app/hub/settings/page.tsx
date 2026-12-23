import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listAnnouncements, getStats } from "@/lib/queries";
import { PageHeader, Card } from "@/components/ui/ui";
import { ConfirmButton, AnnouncementForm, ProfileForm } from "@/components/ui/forms";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { deleteAnnouncementAction, setUserRoleAction } from "@/actions/misc";
import { logoutAction } from "@/actions/auth";
import { fmtDateTime, initials } from "@/lib/format";
import { Icon } from "@/components/ui/icons";
import type { User } from "@/lib/types";

export const metadata: Metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const isAdmin = user.role === "admin";
  const users = isAdmin ? (getDb().prepare("SELECT id,name,email,role,created_at FROM users ORDER BY created_at").all() as User[]) : [];
  const announcements = listAnnouncements();
  const stats = getStats();

  return (
    <>
      <PageHeader eyebrow="Workspace preferences" title="Settings" desc="Your profile, appearance, company announcements and — for administrators — team roles. Permissions are enforced on the server for every action." />

      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="users" size={19} className="text-accent" /> Your profile</h2>
          <div className="mt-4 flex items-center gap-3.5">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-lg font-extrabold text-white">{initials(user.name)}</span>
            <div><p className="font-bold text-navy-900 dark:text-white">{user.name}</p><p className="text-[13px] text-slate-500">{user.email} · <span className="capitalize">{user.role}</span></p></div>
          </div>
          <ProfileForm name={user.name} />
          <div className="mt-5 grid grid-cols-2 gap-3 text-center text-[13px]">
            <div className="rounded-xl bg-navy-50 py-3 dark:bg-navy-950"><p className="text-lg font-extrabold text-navy-900 dark:text-white">{stats.members}</p><p className="text-slate-500">Team accounts</p></div>
            <div className="rounded-xl bg-navy-50 py-3 dark:bg-navy-950"><p className="text-lg font-extrabold capitalize text-navy-900 dark:text-white">{user.role}</p><p className="text-slate-500">Your access level</p></div>
          </div>
          <form action={logoutAction} className="mt-5"><button type="submit" className="btn btn-ghost w-full"><Icon name="logout" size={16} /> Sign out of AXIOMTECH Hub</button></form>
        </Card>

        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="moon" size={19} className="text-accent" /> Appearance</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">AXIOMTECH identity in light or dark. Your choice is stored on this device and applied instantly.</p>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-navy-800">
            <span className="text-sm font-semibold text-navy-900 dark:text-white">Theme</span><ThemeToggle />
          </div>
          <h3 className="mt-6 font-bold text-navy-900 dark:text-white">Role permissions</h3>
          <ul className="mt-2 space-y-1.5 text-[13px] text-slate-600 dark:text-slate-300">
            <li><b>Viewer</b> — browse dashboard, projects, products, departments, tasks and documents.</li>
            <li><b>Editor</b> — add/edit projects, tasks and documents; restore archived projects.</li>
            <li><b>Admin</b> — delete/archive projects, publish announcements, manage team roles.</li>
          </ul>
        </Card>
      </div>

      <Card className="mt-5 p-6">
        <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="megaphone" size={19} className="text-accent" /> Announcements</h2>
        {isAdmin ? (
          <AnnouncementForm />
        ) : <p className="mt-2 text-sm text-slate-500">Only administrators can publish announcements. Current notices are shown on the Overview dashboard.</p>}
        <ul className="mt-5 divide-y divide-slate-100 dark:divide-navy-800">
          {announcements.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-900 dark:text-white">{a.pinned ? "📌 " : ""}{a.title}</p>
                <p className="text-[13px] text-slate-500">{a.body}</p>
                <p className="text-[11px] text-slate-400">{fmtDateTime(a.created_at)}</p>
              </div>
              {isAdmin ? <form action={deleteAnnouncementAction}><input type="hidden" name="id" value={a.id} /><ConfirmButton label="Delete" confirmText={`Delete announcement "${a.title}"?`} className="btn btn-ghost btn-sm text-rose-600" /></form> : null}
            </li>
          ))}
        </ul>
      </Card>

      {isAdmin ? (
        <Card className="mt-5 overflow-x-auto p-0">
          <div className="p-6 pb-4"><h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="users" size={19} className="text-accent" /> Team accounts &amp; roles</h2><p className="mt-1 text-[13px] text-slate-500">Promote trusted members to editor, or admins as needed. You cannot change your own role here.</p></div>
          <table className="table-x min-w-[640px]">
            <thead><tr><th>Member</th><th>Email</th><th>Role</th><th>Joined</th><th>Set role</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><span className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-full bg-navy-900 text-[11px] font-bold text-white">{initials(u.name)}</span><b className="text-navy-900 dark:text-white">{u.name}{u.id === user.id ? " (you)" : ""}</b></span></td>
                  <td>{u.email}</td>
                  <td className="capitalize font-semibold">{u.role}</td>
                  <td className="text-slate-500">{fmtDateTime(u.created_at)}</td>
                  <td>
                    {u.id === user.id ? <span className="text-[12px] text-slate-400">—</span> : (
                      <form action={setUserRoleAction} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={u.id} />
                        <select name="role" defaultValue={u.role} className="input !w-auto !py-1.5" aria-label={`Role for ${u.name}`}>
                          <option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option>
                        </select>
                        <button type="submit" className="btn btn-ghost btn-sm">Apply</button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : null}
    </>
  );
}
