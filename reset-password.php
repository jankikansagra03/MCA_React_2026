<?php
session_start();

// Check if OTP was verified
if (!isset($_SESSION['reset_email']) || !isset($_SESSION['otp_verified'])) {
    header('Location: forgot-password.php');
    exit;
}

$email = $_SESSION['reset_email'];

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $password = $_POST['password'] ?? '';
    $confirmPassword = $_POST['confirm_password'] ?? '';

    // Validate passwords
    if (strlen($password) < 6) {
        $error = "Password must be at least 6 characters.";
    } elseif ($password !== $confirmPassword) {
        $error = "Passwords do not match.";
    } else {
        // In production, update password in database here
        // For demo, just clear session and redirect

        // Clear session data
        unset($_SESSION['reset_email']);
        unset($_SESSION['otp_sent']);
        unset($_SESSION['otp_verified']);

        // Set success message in session for login page
        $_SESSION['password_reset_success'] = true;

        header('Location: login.php');
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password</title>

    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">

    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            background-color: #f8f9fa;
            min-height: 100vh;
            display: flex;
            align-items: center;
        }

        .card {
            border: none;
            border-radius: 0.75rem;
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
        }

        .btn {
            border-radius: 0.5rem;
            padding: 0.75rem 1.5rem;
            font-weight: 500;
        }

        .form-control {
            border-radius: 0.5rem;
            padding: 0.75rem 1rem;
        }

        .form-control:focus {
            border-color: #0d6efd;
            box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
        }
    </style>
</head>

<body>
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-md-8 col-lg-6">
                <div class="card shadow">
                    <div class="card-body p-4 p-md-5">
                        <div class="text-center mb-5">
                            <h1>Reset Password</h1>
                            <p class="text-muted">
                                Create a new password for <strong><?php echo htmlspecialchars($email); ?></strong>
                            </p>
                        </div>

                        <?php if (isset($error)): ?>
                            <div class="alert alert-danger" role="alert">
                                <?php echo htmlspecialchars($error); ?>
                            </div>
                        <?php endif; ?>

                        <div id="matchError" class="alert alert-danger d-none" role="alert">
                            Passwords do not match!
                        </div>

                        <form method="POST" action="" novalidate id="resetForm">
                            <div class="mb-3">
                                <label for="password" class="form-label">New Password</label>
                                <input
                                    type="password"
                                    class="form-control"
                                    id="password"
                                    name="password"
                                    placeholder="Enter new password"
                                    required
                                    minlength="6">
                                <div class="invalid-feedback">
                                    Password must be at least 6 characters.
                                </div>
                                <small class="form-text text-muted">
                                    Password must be at least 6 characters long.
                                </small>
                            </div>

                            <div class="mb-3">
                                <label for="confirm_password" class="form-label">Confirm New Password</label>
                                <input
                                    type="password"
                                    class="form-control"
                                    id="confirm_password"
                                    name="confirm_password"
                                    placeholder="Confirm new password"
                                    required
                                    minlength="6">
                                <div class="invalid-feedback">
                                    Please confirm your password.
                                </div>
                            </div>

                            <div class="d-grid mb-3">
                                <button type="submit" class="btn btn-primary btn-lg">
                                    Reset Password
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Bootstrap 5 JS Bundle -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

    <!-- Form Validation Script -->
    <script>
        // Bootstrap form validation with password matching
        (function() {
            'use strict'

            const form = document.getElementById('resetForm')
            const password = document.getElementById('password')
            const confirmPassword = document.getElementById('confirm_password')
            const matchError = document.getElementById('matchError')

            form.addEventListener('submit', function(event) {
                // Check if passwords match
                if (password.value !== confirmPassword.value) {
                    event.preventDefault()
                    event.stopPropagation()
                    matchError.classList.remove('d-none')
                    confirmPassword.classList.add('is-invalid')
                } else {
                    matchError.classList.add('d-none')
                }

                if (!form.checkValidity()) {
                    event.preventDefault()
                    event.stopPropagation()
                }

                form.classList.add('was-validated')
            }, false)

            // Hide error when user starts typing
            confirmPassword.addEventListener('input', function() {
                if (password.value === confirmPassword.value) {
                    matchError.classList.add('d-none')
                    confirmPassword.classList.remove('is-invalid')
                }
            })
        })()
    </script>
</body>

</html>