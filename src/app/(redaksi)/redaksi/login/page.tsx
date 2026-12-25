import { redirect } from 'next/navigation'
import { getRedaksiUser } from '@/lib/redaksi-auth'
import { RedaksiLoginForm } from '@/components/redaksi/RedaksiLoginForm'

export const dynamic = 'force-dynamic'

export default async function RedaksiLoginPage() {
  const user = await getRedaksiUser()
  if (user) {
    redirect('/redaksi')
  }
  return <RedaksiLoginForm />
}
