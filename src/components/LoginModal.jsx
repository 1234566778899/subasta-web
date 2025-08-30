// LoginModal.jsx – Solo Google (MUI v5)
import React, { useContext, useState } from "react";
import { useAuth, useSigninCheck, useUser } from "reactfire";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Stack,
    Typography,
    Avatar,
    IconButton,
    Alert,
    CircularProgress,
    Divider,
    Paper,
    Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { AuthContext } from "../contexts/AuthContextApp";

// Pequeño ícono de Google en SVG para el botón
function GoogleIcon(props) {
    return (
        <svg width="18" height="18" viewBox="0 0 48 48" {...props}>
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12
      s5.373-12,12-12c3.059,0,5.842,1.156,7.961,3.039l5.657-5.657C33.69,6.053,29.082,4,24,4C12.955,4,4,12.955,4,24
      s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.57,16.108,18.944,13,24,13c3.059,0,5.842,1.156,7.961,3.039l5.657-5.657
      C33.69,6.053,29.082,4,24,4C16.318,4,9.826,8.337,6.306,14.691z" />
            <path fill="#4CAF50" d="M24,44c5.176,0,9.85-1.977,13.409-5.197l-6.191-5.238C29.091,35.985,26.676,37,24,37
      c-5.206,0-9.62-3.317-11.283-7.957l-6.54,5.037C9.647,39.556,16.286,44,24,44z" />
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.793,2.237-2.272,4.166-4.095,5.565
      c0.001-0.001,0.002-0.001,0.003-0.002l6.191,5.238C36.94,39.1,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
        </svg>
    );
}

export default function LoginModal({ open, onClose }) {
    const auth = useAuth();
    const { data: signInStatus } = useSigninCheck();
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState(null);

    const handleClose = () => {
        if (loading) return; // evitar cerrar mientras carga
        onClose?.();
    };

    const loginWithGoogle = async () => {
        setErr(null);
        setLoading(true);
        try {
            await signInWithPopup(auth, new GoogleAuthProvider());
            onClose?.();
        } catch (e) {
            setErr(e?.message || "Error al iniciar sesión con Google");
        } finally {
            setLoading(false);
        }
    };

    const doSignOut = async () => {
        setErr(null);
        setLoading(true);
        try {
            await signOut(auth);
        } catch (e) {
            setErr(e?.message || "No se pudo cerrar sesión");
        } finally {
            setLoading(false);
        }
    };

    const isLogged = !!(signInStatus?.signedIn && user?.uid);
    const photoURL = user?.photoURL || "";
    const displayName = user?.displayName || user?.email || "Usuario";

    return (
        <Dialog
            open={!!open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
            sx={{
                "& .MuiPaper-root": {
                    borderRadius: 3,
                    overflow: "hidden",
                },
            }}
        >
            <DialogTitle sx={{ pr: 6 }}>
                <Stack spacing={0.5}>
                    <Typography variant="h6" fontWeight={800}>
                        {isLogged ? "Sesión activa" : "Inicia sesión"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {isLogged
                            ? "Ya estás autenticado. Puedes continuar o cerrar sesión."
                            : "Accede con tu cuenta de Google para continuar."}
                    </Typography>
                </Stack>
                <IconButton
                    aria-label="Cerrar"
                    onClick={handleClose}
                    sx={{ position: "absolute", right: 8, top: 8 }}
                    disabled={loading}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ pt: 1 }}>
                <Stack spacing={2}>
                    {err && <Alert severity="error">{err}</Alert>}

                    {isLogged ? (
                        <Paper
                            variant="outlined"
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Avatar src={photoURL} alt={displayName} sx={{ width: 48, height: 48 }} />
                            <Box flex={1}>
                                <Typography fontWeight={700}>{displayName}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {user?.data?.email}
                                </Typography>
                            </Box>
                            <ChipOnline />
                        </Paper>
                    ) : (
                        <>
                            <Button
                                onClick={loginWithGoogle}
                                disabled={loading}
                                fullWidth
                                size="large"
                                startIcon={<GoogleIcon />}
                                variant="contained"
                                sx={{
                                    textTransform: "none",
                                    fontWeight: 700,
                                    borderRadius: 2,
                                    py: 1.2,
                                    background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                                    "&:hover": {
                                        background: "linear-gradient(90deg, #673AB7, #D81B60)",
                                    },
                                }}
                            >
                                {loading ? (
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <CircularProgress size={18} color="inherit" />
                                        <span>Conectando…</span>
                                    </Stack>
                                ) : (
                                    "Continuar con Google"
                                )}
                            </Button>

                            <Divider flexItem>
                                <Typography variant="caption" color="text.secondary">
                                    Acceso seguro con Google
                                </Typography>
                            </Divider>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                                textAlign="center"
                            >
                                Al continuar, aceptas nuestros Términos y Política de Privacidad.
                            </Typography>
                        </>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
                {isLogged ? (
                    <Stack direction="row" spacing={1.5} width="100%">
                        <Button
                            onClick={handleClose}
                            variant="outlined"
                            fullWidth
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                        >
                            Continuar
                        </Button>
                        <Button
                            onClick={doSignOut}
                            color="error"
                            variant="contained"
                            disabled={loading}
                            fullWidth
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                        >
                            {loading ? "Cerrando…" : "Cerrar sesión"}
                        </Button>
                    </Stack>
                ) : (
                    <Button
                        onClick={handleClose}
                        variant="text"
                        disabled={loading}
                        sx={{ textTransform: "none" }}
                    >
                        Cancelar
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}

function ChipOnline() {
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
                px: 1.25,
                py: 0.5,
                borderRadius: 999,
                bgcolor: "success.50",
                border: "1px solid",
                borderColor: "success.light",
            }}
        >
            <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: "50%" }} />
            <Typography variant="caption" color="success.main" fontWeight={700}>
                En línea
            </Typography>
        </Stack>
    );
}
