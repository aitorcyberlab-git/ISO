import { useState, useEffect, useCallback } from "react";
import { createClient } from "@metagptx/web-sdk";
import { Users, Plus, Pencil, Trash2, Shield, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Layout from "@/components/Layout";
import { useAuth, getLocalAuthToken, LocalUser } from "@/lib/authContext";
import { useI18n } from "@/lib/i18n";

const client = createClient();

export default function UserManagement() {
  const { isAdmin } = useAuth();
  const { t } = useI18n();
  const [users, setUsers] = useState<LocalUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<LocalUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<LocalUser | null>(null);

  // Form state
  const [formUsername, setFormUsername] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formDisplayName, setFormDisplayName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formRole, setFormRole] = useState("user");

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const token = getLocalAuthToken();
      const response = await client.apiCall.invoke({
        url: "/api/v1/local-auth/users",
        method: "GET",
        options: {
          headers: { Authorization: `Bearer ${token}` },
        },
      });
      setUsers((response.data as LocalUser[]) || []);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setError(error?.response?.data?.detail || "Error loading users");
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin, fetchUsers]);

  const openCreateDialog = () => {
    setEditingUser(null);
    setFormUsername("");
    setFormPassword("");
    setFormDisplayName("");
    setFormEmail("");
    setFormRole("user");
    setShowDialog(true);
  };

  const openEditDialog = (user: LocalUser) => {
    setEditingUser(user);
    setFormUsername(user.username);
    setFormPassword("");
    setFormDisplayName(user.display_name || "");
    setFormEmail(user.email || "");
    setFormRole(user.role);
    setShowDialog(true);
  };

  const handleSave = async () => {
    setError("");
    const token = getLocalAuthToken();

    try {
      if (editingUser) {
        // Update user
        const updateData: Record<string, string | boolean | undefined> = {
          display_name: formDisplayName,
          email: formEmail,
          role: formRole,
        };
        if (formPassword) {
          updateData.password = formPassword;
        }
        await client.apiCall.invoke({
          url: `/api/v1/local-auth/users/${editingUser.id}`,
          method: "PUT",
          data: updateData,
          options: {
            headers: { Authorization: `Bearer ${token}` },
          },
        });
      } else {
        // Create user
        await client.apiCall.invoke({
          url: "/api/v1/local-auth/users",
          method: "POST",
          data: {
            username: formUsername,
            password: formPassword,
            display_name: formDisplayName,
            email: formEmail,
            role: formRole,
          },
          options: {
            headers: { Authorization: `Bearer ${token}` },
          },
        });
      }
      setShowDialog(false);
      fetchUsers();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setError(error?.response?.data?.detail || "Error saving user");
    }
  };

  const handleDelete = async () => {
    if (!deleteUser) return;
    const token = getLocalAuthToken();
    try {
      await client.apiCall.invoke({
        url: `/api/v1/local-auth/users/${deleteUser.id}`,
        method: "DELETE",
        options: {
          headers: { Authorization: `Bearer ${token}` },
        },
      });
      setDeleteUser(null);
      fetchUsers();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setError(error?.response?.data?.detail || "Error deleting user");
    }
  };

  const handleToggleActive = async (user: LocalUser) => {
    const token = getLocalAuthToken();
    try {
      await client.apiCall.invoke({
        url: `/api/v1/local-auth/users/${user.id}`,
        method: "PUT",
        data: { is_active: !user.is_active },
        options: {
          headers: { Authorization: `Bearer ${token}` },
        },
      });
      fetchUsers();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setError(error?.response?.data?.detail || "Error updating user");
    }
  };

  if (!isAdmin) {
    return (
      <Layout>
        <div className="text-white">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <Shield className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">{t.users_access_denied}</h1>
            <p className="text-slate-400">{t.users_admin_only}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <Users className="h-7 w-7 text-blue-500" />
              {t.users_title}
            </h1>
            <p className="text-slate-400 mt-1">{t.users_subtitle}</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="h-4 w-4 mr-2" />
            {t.users_new}
          </Button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-6">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Users table */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">{t.common_loading}</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">{t.users_no_users}</p>
          </div>
        ) : (
          <div className="bg-[#1E293B] border border-slate-700/50 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_username}
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_name}
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_email}
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_role}
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_status}
                    </th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-slate-400">
                      {t.users_col_actions}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-slate-700/30 hover:bg-slate-700/20">
                      <td className="px-6 py-4">
                        <span className="font-medium text-white">{u.username}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-300">
                        {u.display_name || "-"}
                      </td>
                      <td className="px-6 py-4 text-slate-300">
                        {u.email || "-"}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            u.role === "admin"
                              ? "bg-purple-500/20 text-purple-300"
                              : "bg-blue-500/20 text-blue-300"
                          }`}
                        >
                          {u.role === "admin" ? (
                            <Shield className="h-3 w-3" />
                          ) : (
                            <UserCheck className="h-3 w-3" />
                          )}
                          {u.role === "admin" ? t.users_role_admin : t.users_role_user}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            u.is_active
                              ? "bg-green-500/20 text-green-300"
                              : "bg-red-500/20 text-red-300"
                          }`}
                        >
                          {u.is_active ? t.users_status_active : t.users_status_inactive}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleActive(u)}
                            className={u.is_active ? "text-orange-400 hover:text-orange-300" : "text-green-400 hover:text-green-300"}
                            title={u.is_active ? t.users_deactivate : t.users_activate}
                          >
                            {u.is_active ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(u)}
                            className="text-slate-400 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          {u.username !== "ADMINISTRATOR" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteUser(u)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-[#1E293B] border-slate-700 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingUser ? t.users_edit : t.users_new}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label className="text-slate-300">{t.users_col_username}</Label>
              <Input
                value={formUsername}
                onChange={(e) => setFormUsername(e.target.value)}
                disabled={!!editingUser}
                className="bg-[#0F172A] border-slate-600 text-white"
                placeholder={t.login_username_placeholder}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {editingUser ? t.users_new_password : t.login_password}
              </Label>
              <Input
                type="password"
                value={formPassword}
                onChange={(e) => setFormPassword(e.target.value)}
                className="bg-[#0F172A] border-slate-600 text-white"
                placeholder={editingUser ? t.users_password_placeholder_edit : t.login_password_placeholder}
                required={!editingUser}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">{t.users_col_name}</Label>
              <Input
                value={formDisplayName}
                onChange={(e) => setFormDisplayName(e.target.value)}
                className="bg-[#0F172A] border-slate-600 text-white"
                placeholder={t.users_name_placeholder}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">{t.users_col_email}</Label>
              <Input
                type="email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                className="bg-[#0F172A] border-slate-600 text-white"
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">{t.users_col_role}</Label>
              <Select value={formRole} onValueChange={setFormRole}>
                <SelectTrigger className="bg-[#0F172A] border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border-slate-700">
                  <SelectItem value="user" className="text-white">{t.users_role_user}</SelectItem>
                  <SelectItem value="admin" className="text-white">{t.users_role_admin}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => setShowDialog(false)} className="text-slate-300">
                {t.common_cancel}
              </Button>
              <Button
                onClick={handleSave}
                disabled={!formUsername || (!editingUser && !formPassword)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {editingUser ? t.common_save : t.common_create}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteUser} onOpenChange={() => setDeleteUser(null)}>
        <AlertDialogContent className="bg-[#1E293B] border-slate-700 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>{t.users_delete_title}</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              {t.users_delete_desc} ({deleteUser?.username})
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-700 text-white border-slate-600 hover:bg-slate-600">
              {t.common_cancel}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white">
              {t.common_delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
    </Layout>
  );
}