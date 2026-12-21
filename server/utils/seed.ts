import { eq, and } from 'drizzle-orm'
import { db, schema } from 'hub:db'
import { hashUserPassword } from './hashing'

export const seedDatabase = async () => {
  console.log('Running DB seed task...')
  const results = []

  // 1. Seed Roles
  const appConfig = useAppConfig()
  const systemRoles = ['admin', 'manager', 'user', 'public']
  const configRoles = appConfig.crud?.rolesToSeed || []
  const rolesToSeed = Array.from(new Set([...systemRoles, ...configRoles]))
  const roleIds: Record<string, number> = {}

  for (const roleName of rolesToSeed) {
    let [role] = await db.select().from(schema.roles).where(eq(schema.roles.name, roleName)).limit(1)

    if (!role) {
      console.log(`Seeding role: ${roleName}...`)
      await db.insert(schema.roles).values({
        name: roleName,
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      const [seededRole] = await db.select().from(schema.roles).where(eq(schema.roles.name, roleName)).limit(1)
      if (!seededRole) throw new Error(`Failed to load seeded role: ${roleName}`)
      role = seededRole
      console.log(`Role ${roleName} seeded.`)
    }

    if (role) {
      roleIds[roleName] = role.id
    }
  }

  // 2. SEED RESOURCES
  const excludedTables = ['permissions', 'resources', 'roleResourcePermissions', 'systemFields', 'baseFields']
  const resourcesToSeed = Object.keys(schema).filter(key =>
    !key.endsWith('Relations') && !excludedTables.includes(key),
  )
  const resourceIds: Record<string, number> = {}

  for (const resourceName of resourcesToSeed) {
    let [resource] = await db.select().from(schema.resources).where(eq(schema.resources.name, resourceName)).limit(1)

    if (!resource) {
      console.log(`Seeding resource: ${resourceName}...`)
      await db.insert(schema.resources).values({
        name: resourceName,
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      const [seededResource] = await db.select().from(schema.resources).where(eq(schema.resources.name, resourceName)).limit(1)
      if (!seededResource) throw new Error(`Failed to load seeded resource: ${resourceName}`)
      resource = seededResource
    }
    if (resource) {
      resourceIds[resourceName] = resource.id
    }
  }

  // 3. SEED PERMISSIONS
  const permissionsToSeed = ['create', 'read', 'read_own', 'update', 'delete', 'update_own', 'delete_own', 'list', 'list_all', 'list_own', 'update_status'] as const
  const permissionIds: Record<string, number> = {}

  for (const code of permissionsToSeed) {
    let [permission] = await db.select().from(schema.permissions).where(eq(schema.permissions.code, code)).limit(1)

    if (!permission) {
      console.log(`Seeding permission: ${code}...`)
      const name = code.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')

      await db.insert(schema.permissions).values({
        name,
        code,
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      const [seededPermission] = await db.select().from(schema.permissions).where(eq(schema.permissions.code, code)).limit(1)
      if (!seededPermission) throw new Error(`Failed to load seeded permission: ${code}`)
      permission = seededPermission
    }
    if (permission) {
      permissionIds[code] = permission.id
    }
  }

  // Helper function to assign a permission if it doesn't exist
  const assignPermission = async (roleId: number, resourceId: number, permCode: string) => {
    const pId = permissionIds[permCode]
    if (!pId) return

    const [existing] = await db.select().from(schema.roleResourcePermissions)
      .where(and(
        eq(schema.roleResourcePermissions.roleId, roleId),
        eq(schema.roleResourcePermissions.resourceId, resourceId),
        eq(schema.roleResourcePermissions.permissionId, pId),
      ))
      .limit(1)

    if (!existing) {
      await db.insert(schema.roleResourcePermissions).values({
        roleId,
        resourceId,
        permissionId: pId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }
  }

  // 4. ASSIGN PERMISSIONS DYNAMICALLY
  for (const roleName of rolesToSeed) {
    // Admin usually bypasses or gets all; Public gets nothing by default
    if (roleName === 'admin' || roleName === 'public') continue

    const rId = roleIds[roleName]
    for (const resourceName of resourcesToSeed) {
      const resId = resourceIds[resourceName]
      if (!rId || !resId) continue

      let permsToAssign: string[] = []
      if (roleName === 'manager') {
        // Managers get full operational access to every resource
        permsToAssign = [...permissionsToSeed]
      }
      else {
        // Others (Support, Customer, User) only get control over their own records
        // Admin must explicitly grant 'read' or 'list' via the UI to show tables in their dashboard
        permsToAssign = ['list_own', 'read_own', 'update_own', 'delete_own']
      }

      for (const permCode of permsToAssign) {
        await assignPermission(rId, resId, permCode)
      }
    }
  }

  // 4a. ASSIGN PUBLIC PERMISSIONS
  const publicRoleId = roleIds.public
  if (publicRoleId) {
    const publicGrants: Record<string, string[]> = {
      testimonials: ['list', 'read', 'create'],
      subscribers: ['create'],
      roles: ['list'],
    }

    for (const [resourceName, perms] of Object.entries(publicGrants)) {
      const resId = resourceIds[resourceName]
      if (!resId) continue

      for (const permCode of perms) {
        await assignPermission(publicRoleId, resId, permCode)
      }
    }
  }

  // 5. SEED USERS
  const config = useRuntimeConfig()
  const usersToSeed = [
    { email: config.adminEmail, name: 'Admin User', role: 'admin' },
    { email: 'manager@example.com', name: 'Manager User', role: 'manager' },
    { email: 'moderator@example.com', name: 'Moderator User', role: 'moderator' },
    { email: 'customer@example.com', name: 'Customer User', role: 'customer' },
  ]

  for (const userData of usersToSeed) {
    const [existingUser] = await db.select().from(schema.users).where(eq(schema.users.email, userData.email)).limit(1)

    if (!existingUser) {
      console.log(`Seeding user: ${userData.email}...`)
      const passwordToHash = userData.role === 'admin' ? '$1Password' : '$1Password'
      const hashedPassword = await hashUserPassword(passwordToHash)

      await db.insert(schema.users).values({
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        avatar: `https://i.pravatar.cc/150?u=${userData.role}`,
        roleId: roleIds[userData.role],
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      console.log(`User ${userData.email} seeded.`)
      results.push(userData.role)
    }
  }

  return { result: 'success', seeded: results }
}
