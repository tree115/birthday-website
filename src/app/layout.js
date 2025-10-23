import "./globals.css"

export const metadata = {
  title: "☺️",
  description: "A special thing",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
