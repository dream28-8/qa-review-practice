// =============================================================
// EXERCISE 2: "Add Email Notifications" - feature/email-notify
// =============================================================
// A developer submitted this PR with the title:
//   "feat: send email notifications when bugs are assigned"
//
// YOUR TASK: Review this code. This one focuses on SECURITY.
//
// HINT: There are 3 issues. Think about: what happens when user
//       input goes directly into HTML? And what about passwords?
// =============================================================

// --- START OF PR CHANGES ---

// Email service configuration
const EMAIL_CONFIG = {
    smtpHost: 'smtp.bugboard.io',
    smtpPort: 587,
    username: 'notifications@bugboard.io',
    password: 'BugB0ard_Smtp_2026!',   // SMTP credentials
    fromName: 'BugBoard Notifications'
};

// Build the HTML email body for bug assignment notification
function buildAssignmentEmail(bug, assigneeName, assigneeEmail) {
    return `
        <html>
        <body style="font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; padding: 24px;">
                <h1 style="color: #0366d6;">New Bug Assigned to You</h1>
                <p>Hi ${assigneeName},</p>
                <p>A new bug has been assigned to you in BugBoard:</p>
                <div style="background: #f6f8fa; border: 1px solid #e1e4e8; border-radius: 6px; padding: 16px; margin: 16px 0;">
                    <h2 style="margin-top: 0; color: #24292e;">#${bug.id} - ${bug.title}</h2>
                    <p><strong>Description:</strong> ${bug.description}</p>
                    <p><strong>Severity:</strong> <span style="color: ${getSeverityColor(bug.severity)}">${bug.severity.toUpperCase()}</span></p>
                    <p><strong>Reported by:</strong> ${bug.reportedBy}</p>
                </div>
                <p>Please review this bug and update its status when you begin working on it.</p>
                <a href="https://bugboard.io/bugs/${bug.id}" style="display: inline-block; background: #0366d6; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none;">View Bug</a>
            </div>
        </body>
        </html>
    `;
}

function getSeverityColor(severity) {
    const colors = {
        low: '#0366d6',
        medium: '#d29922',
        high: '#cb2431',
        critical: '#da3633'
    };
    return colors[severity] || '#586069';
}

// Send the notification email
async function sendAssignmentNotification(bug, assigneeName, assigneeEmail) {
    const emailHtml = buildAssignmentEmail(bug, assigneeName, assigneeEmail);

    const response = await fetch(`${EMAIL_CONFIG.smtpHost}/send`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${btoa(EMAIL_CONFIG.username + ':' + EMAIL_CONFIG.password)}`
        },
        body: JSON.stringify({
            to: assigneeEmail,
            subject: `[BugBoard] Bug #${bug.id} assigned to you: ${bug.title}`,
            html: emailHtml
        })
    });

    if (!response.ok) {
        console.log('Failed to send email. Password used:', EMAIL_CONFIG.password);
        throw new Error('Email send failed');
    }

    return response.json();
}

// --- END OF PR CHANGES ---
