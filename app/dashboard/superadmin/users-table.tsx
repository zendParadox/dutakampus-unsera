"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { UserRole, UserStatus } from "@/types/database.types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUserRole } from "@/app/_lib/actions";
import { useRouter } from "next/navigation";

// Define the User type based on what we fetch
type User = {
  id: string;
  email: string | null;
  full_name: string | null;
  role: string; // or UserRole
  division: string | null;
  status: string | null; // or UserStatus
  created_at: string | null;
};

type Props = {
  initialUsers: User[];
};

export function UsersTable({ initialUsers }: Props) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Form state
  const [role, setRole] = useState<UserRole>("Candidate");
  const [status, setStatus] = useState<UserStatus>("Pending");

  const handleEditClick = (user: User) => {
    setSelectedUser(user);
    setRole(user.role as UserRole);
    setStatus((user.status as UserStatus) || "Pending");
    setOpen(true);
  };

  const handleSave = async () => {
    if (!selectedUser) return;
    setLoading(true);
    try {
      await updateUserRole({ userId: selectedUser.id, role, status });
      setOpen(false);
      router.refresh(); // Refresh server data
    } catch (error) {
      console.error(error);
      alert("Failed to update user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-slate-100 bg-slate-50/50">
            <TableHead className="pl-6 h-12 text-slate-500 font-medium">Nama Lengkap</TableHead>
            <TableHead className="text-slate-500 font-medium">Email</TableHead>
            <TableHead className="text-slate-500 font-medium">Role</TableHead>
            <TableHead className="text-slate-500 font-medium">Divisi</TableHead>
            <TableHead className="text-slate-500 font-medium">Status</TableHead>
            <TableHead className="text-right pr-6 text-slate-500 font-medium">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {initialUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.full_name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    user.role === "SuperAdmin"
                      ? "bg-red-50 text-red-700 border-red-200"
                      : user.role === "Committee"
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }
                >
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell>{user.division || "-"}</TableCell>
              <TableCell>
                <Badge
                  className={
                    user.status === "Active"
                      ? "bg-green-100 text-green-700 hover:bg-green-200 border-green-200"
                      : "bg-slate-100 text-slate-700 border-slate-200"
                  }
                >
                  {user.status || "Pending"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditClick(user)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Custom Modal Implementation */}
      {open && (
        <div className="fixed inset-0 z-[50000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 flex flex-col" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Edit User</h2>
                <p className="text-sm text-slate-500 mt-1">{selectedUser?.full_name}</p>
              </div>
              <button 
                onClick={() => setOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <span className="sr-only">Close</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label htmlFor="role" className="text-sm font-semibold text-slate-700">
                  Role
                </label>
                <div className="relative">
                  <Select
                    value={role}
                    onValueChange={(v) => setRole(v as UserRole)}
                  >
                    <SelectTrigger className="w-full h-11">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent className="z-[60000]">
                      <SelectItem value="SuperAdmin">SuperAdmin</SelectItem>
                      <SelectItem value="Committee">Committee</SelectItem>
                      <SelectItem value="Candidate">Candidate</SelectItem>
                      <SelectItem value="Leader">Leader</SelectItem>
                      <SelectItem value="Alumni">Alumni</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="status" className="text-sm font-semibold text-slate-700">
                  Status
                </label>
                <div className="relative">
                  <Select
                    value={status}
                    onValueChange={(v) => setStatus(v as UserStatus)}
                  >
                    <SelectTrigger className="w-full h-11">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="z-[60000]">
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            {/* Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
               <Button
                variant="outline"
                className="h-11 px-6 border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                onClick={() => setOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white" 
                onClick={handleSave} 
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
