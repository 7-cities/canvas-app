Set shell = CreateObject("WScript.Shell")
Set http = CreateObject("MSXML2.XMLHTTP")

' Check if server is already running
On Error Resume Next
http.Open "GET", "http://localhost:3000", False
http.Send
serverRunning = (http.Status = 200)
On Error GoTo 0

If Not serverRunning Then
    ' Start the dev server hidden in background
    shell.Run "cmd /c cd /d ""C:\Users\micha\OneDrive\Documents\Code Projects\Canva\canvas-app"" && npm run dev", 0, False
    ' Wait for server to be ready
    Dim attempts
    attempts = 0
    Do While attempts < 30
        WScript.Sleep 1000
        On Error Resume Next
        http.Open "GET", "http://localhost:3000", False
        http.Send
        If http.Status = 200 Then Exit Do
        On Error GoTo 0
        attempts = attempts + 1
    Loop
End If

' Open in browser
shell.Run "http://localhost:3000"
