@echo off
echo Opening Travel CRM in browser...
start http://localhost:3000
```

---

## 📂 Complete Script Collection

Create all these files in `C:\Users\User\Desktop\travel_crm`:
```
travel_crm/
├── setup.bat              ← Main setup (run once)
├── start-all.bat          ← Start both servers
├── start-backend.bat      ← Start backend only
├── start-frontend.bat     ← Start frontend only
├── stop-all.bat           ← Stop all servers
├── check-status.bat       ← Check what's running
├── reset-database.bat     ← Reset DB to fresh state
├── install-all.bat        ← Reinstall dependencies
├── open-vscode.bat        ← Open in VS Code
└── open-browser.bat       ← Open in browser