<?php
session_start();

// Check if email exists in session
if (!isset($_SESSION['reset_email']) || !isset($_SESSION['otp_sent'])) {
    header('Location: forgot-password.php');
    exit;
}

$email = $_SESSION['reset_email'];

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $otp = filter_input(INPUT_POST, 'otp', FILTER_SANITIZE_STRING);

    // Validate OTP format (6 digits)
    if ($otp && preg_match('/^\d{6}$/', $otp)) {
        // In production, verify OTP here
        // For demo, just mark as verified
        $_SESSION['otp_verified'] = true;
        header('Location: reset-password.php');
        exit;
    } else {
        $error = "Please enter a valid 6-digit OTP.";
    }
}

// Handle AJAX resend OTP request
if (isset($_GET['resend']) && $_GET['resend'] === '1') {
    // In production, generate and send new OTP here
    echo json_encode(['success' => true, 'message' => 'OTP resent successfully']);
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enter OTP</title>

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
                            <h1>Enter OTP</h1>
                            <p class="text-muted">
                                We've sent a verification code to <strong><?php echo htmlspecialchars($email); ?></strong>
                            </p>
                        </div>

                        <?php if (isset($error)): ?>
                            <div class="alert alert-danger" role="alert">
                                <?php echo htmlspecialchars($error); ?>
                            </div>
                        <?php endif; ?>

                        <div id="successMessage" class="alert alert-success d-none" role="alert">
                            OTP resent successfully!
                        </div>

                        <form method="POST" action="" novalidate>
                            <div class="mb-3">
                                <label for="otp" class="form-label">OTP Code</label>
                                <input
                                    type="text"
                                    class="form-control"
                                    id="otp"
                                    name="otp"
                                    placeholder="Enter 6-digit OTP"
                                    required
                                    minlength="6"
                                    maxlength="6"
                                    pattern="[0-9]{6}"
                                    value="<?php echo isset($_POST['otp']) ? htmlspecialchars($_POST['otp']) : ''; ?>">
                                <div class="invalid-feedback">
                                    Please enter a valid 6-digit OTP.
                                </div>
                            </div>

                            <div class="d-grid mb-3">
                                <button type="submit" class="btn btn-primary btn-lg">
                                    Verify OTP
                                </button>
                            </div>

                            <div class="text-center">
                                <span class="text-muted">Didn't receive the code? </span>
                                <button type="button" id="resendBtn" class="btn btn-link text-decoration-none p-0">
                                    Resend OTP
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

    <!-- Form Validation and Resend OTP Script -->
    <script>
        // Bootstrap form validation
        (function() {
            'use strict'

            const form = document.querySelector('form')

            form.addEventListener('submit', function(event) {
                if (!form.checkValidity()) {
                    event.preventDefault()
                    event.stopPropagation()
                }

                form.classList.add('was-validated')
            }, false)
        })()

        // Resend OTP functionality
        document.getElementById('resendBtn').addEventListener('click', function() {
            const successMessage = document.getElementById('successMessage');

            // Show loading state
            this.disabled = true;
            this.textContent = 'Sending...';

            // Make AJAX request to resend OTP
            fetch('?resend=1')
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        successMessage.classList.remove('d-none');
                        setTimeout(() => {
                            successMessage.classList.add('d-none');
                        }, 3000);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Failed to resend OTP. Please try again.');
                })
                .finally(() => {
                    this.disabled = false;
                    this.textContent = 'Resend OTP';
                });
        });
    </script>
</body>

</html>