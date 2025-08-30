// HomeApp – versión con Material UI (similar a Angular Material)
// Requiere: @mui/material @mui/icons-material

import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Box,
    Stack,
    Button,
    LinearProgress,
    Paper,
} from "@mui/material";
import {
    Gavel,
    AccessTime,
    Group,
    Star,
} from "@mui/icons-material";
import axios from "axios";
import { CONFIG } from "../config";
import LoginModal from "../components/LoginModal";
import { AuthContext } from "../contexts/AuthContextApp";

export default function HomeApp() {
    const navigate = useNavigate();
    const [products, setProducts] = useState(null);
    const [open, setOpen] = useState(false);
    const { user } = useContext(AuthContext);

    const getProducts = () => {
        axios.get(`${CONFIG.url}/product`)
            .then(res => {
                setProducts(res.data);
            })
            .catch(err => {
                console.log(err);
            })
    }

    useEffect(() => {
        getProducts();
    }, []);
    return (
        <>
            <LoginModal open={open} onClose={() => setOpen(false)} />
            <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
                <AppBar
                    position="sticky"
                    elevation={0}
                    sx={{ bgcolor: "#fff", borderBottom: 1, borderColor: "divider" }}
                >
                    <Toolbar sx={{ justifyContent: "space-between" }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Box
                                sx={{
                                    p: 1,
                                    borderRadius: 2,
                                    background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                                    color: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Gavel />
                            </Box>
                            <Box>
                                <Typography
                                    variant="h5"
                                    fontWeight={800}
                                    sx={{
                                        background: "linear-gradient(90deg, #5E35B1, #D81B60)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    SubastaLive
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Subastas en tiempo real
                                </Typography>
                            </Box>

                        </Stack>

                        <Stack direction="row" spacing={4} sx={{ display: { xs: "none", md: "flex" } }}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Group color="primary" fontSize="small" />
                                <Typography variant="body2" color="text.secondary">
                                    156 usuarios activos
                                </Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <AccessTime color="secondary" fontSize="small" />
                                <Typography variant="body2" color="text.secondary">
                                    12 subastas activas
                                </Typography>
                            </Stack>
                            {
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Box>
                                        <Button
                                            onClick={() => setOpen(true)}
                                            variant="contained"
                                            sx={{
                                                background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                                                fontWeight: 700,
                                                borderRadius: 2,
                                            }}
                                        >
                                            {user ? "Cerrar sesión" : "Iniciar sesión"}
                                        </Button>
                                    </Box>
                                </Stack>
                            }
                        </Stack>
                    </Toolbar>
                </AppBar>
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Box mb={4}>
                        <Typography variant="h6" fontWeight={800} gutterBottom>
                            Subastas Activas
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Encuentra las mejores ofertas y puja en tiempo real
                        </Typography>
                    </Box>

                    {
                        products && (
                            <Grid container spacing={3}>
                                {products.map((product) => {
                                    const progress = Math.round((product.currentPrice / product.startPrice) * 100);

                                    return (
                                        <Grid item xs={12} md={6} lg={4} key={product._id}>
                                            <Card
                                                onClick={() => navigate(`/subasta/${product._id}`)}
                                                sx={{
                                                    cursor: "pointer",
                                                    position: "relative",
                                                    border: 1,
                                                    borderColor: "divider",
                                                    borderRadius: 3,
                                                    overflow: "hidden",
                                                    transition: "0.3s",
                                                    "&:hover": { transform: "translateY(-6px)", boxShadow: 4 },
                                                }}
                                            >
                                                {product.featured && (
                                                    <Chip
                                                        icon={<Star sx={{ color: "#fff !important" }} />}
                                                        label="Destacado"
                                                        sx={{
                                                            position: "absolute",
                                                            top: 16,
                                                            left: 16,
                                                            zIndex: 2,
                                                            bgcolor: "linear-gradient(90deg,#FFB300,#FB8C00)",
                                                            color: "#fff",
                                                            fontWeight: 700,
                                                        }}
                                                    />
                                                )}

                                                <Chip
                                                    icon={<Group color="primary" fontSize="small" />}
                                                    label={product.bidders}
                                                    size="small"
                                                    sx={{
                                                        position: "absolute",
                                                        top: 16,
                                                        right: 16,
                                                        zIndex: 2,
                                                        bgcolor: "#fff",
                                                    }}
                                                />

                                                <CardMedia
                                                    component="img"
                                                    height="220"
                                                    image={product.images[0]}
                                                    alt={product.title}
                                                />

                                                <CardContent>
                                                    <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                                                        {product.title}
                                                    </Typography>

                                                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                                        <Typography variant="h6" color="primary" fontWeight={800}>
                                                            S/. {product.currentPrice.toFixed(2)}
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{ textDecoration: "line-through" }}
                                                        >
                                                            S/. {product.startPrice.toFixed(2)}
                                                        </Typography>
                                                    </Stack>

                                                    <Typography variant="caption" color="text.secondary">
                                                        Puja actual
                                                    </Typography>

                                                    <Stack direction="row" spacing={2} alignItems="center" mt={2}>
                                                        <Paper
                                                            elevation={0}
                                                            sx={{
                                                                px: 2,
                                                                py: 1,
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 1,
                                                                borderRadius: 2,
                                                                bgcolor: "linear-gradient(90deg,#E91E63,#F06292)",
                                                                color: "#fff",
                                                                flex: 1,
                                                            }}
                                                        >
                                                            <AccessTime fontSize="small" />
                                                            <Typography fontWeight={600}>{product.time}</Typography>
                                                        </Paper>

                                                        <Button
                                                            variant="contained"
                                                            sx={{
                                                                background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                                                                fontWeight: 700,
                                                                borderRadius: 2,
                                                            }}
                                                        >
                                                            Pujar
                                                        </Button>
                                                    </Stack>

                                                    <Box mt={3}>
                                                        <Stack direction="row" justifyContent="space-between" mb={0.5}>
                                                            <Typography variant="caption" color="text.secondary">
                                                                Progreso
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {progress}%
                                                            </Typography>
                                                        </Stack>
                                                        <LinearProgress
                                                            variant="determinate"
                                                            value={progress}
                                                            sx={{ height: 8, borderRadius: 5 }}
                                                        />
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    );
                                })}
                            </Grid>
                        )
                    }
                </Container>
            </Box>
        </>
    );
}
