export const USER_ROLE_LABELS = {
  ADMIN: "Admin",
  NOTULIS: "Notulis / Staf",
  PIMPINAN: "Pimpinan / Manajer",
} as const;

export type UserRole = keyof typeof USER_ROLE_LABELS;

export const USER_ROLE_NAV_ACCESS: Record<UserRole, readonly string[]> = {
  ADMIN: ["/", "/documents", "/upload", "/reports", "/action-items"],
  NOTULIS: ["/", "/documents", "/upload", "/reports"],
  PIMPINAN: ["/", "/reports", "/action-items"],
};
