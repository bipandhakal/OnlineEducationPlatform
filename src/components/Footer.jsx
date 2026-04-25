import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer" role="contentinfo">
      <p>© {year} Online Education Platform. All rights reserved.</p>
      <p>Designed by Bipan Dhakal</p>
    </footer>
  )
}
