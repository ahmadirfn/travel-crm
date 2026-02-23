import { AuthProvider } from '../lib/AuthContext';
import '../globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Everything inside the body MUST be inside AuthProvider */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
