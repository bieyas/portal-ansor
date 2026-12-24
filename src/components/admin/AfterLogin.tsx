import React from 'react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export function AfterLogin() {
  return (
    <div className="ansor-login-footer">
      <a href="/" className="ansor-login-footer__back">
        <ArrowLeft size={15} />
        <span>Kembali ke Portal Publik ansorjombang.org</span>
      </a>
      <div className="ansor-login-footer__credit">
        <ShieldCheck size={13} />
        <span>Tim Media &amp; Siber PC GP Ansor Kabupaten Jombang</span>
      </div>
    </div>
  )
}

export default AfterLogin
