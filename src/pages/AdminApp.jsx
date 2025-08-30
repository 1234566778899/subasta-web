// AuctionManagement.jsx – MUI v5 (Angular Material style)
// Requiere: @mui/material @mui/icons-material react-router-dom

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Grid,
    Paper,
    Box,
    Stack,
    Button,
    TextField,
    InputAdornment,
    Select,
    MenuItem,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip,
    Avatar,
    Card,
    CardContent,
} from "@mui/material";
import {
    Add as AddIcon,
    Search as SearchIcon,
    FilterList as FilterListIcon,
    Edit as EditIcon,
    Pause as PauseIcon,
    PlayArrow as PlayIcon,
    Delete as DeleteIcon,
    Visibility as VisibilityIcon,
    AccessTime as ClockIcon,
    People as UsersIcon,
    TrendingUp as TrendingUpIcon,
    Event as CalendarIcon,
    AttachMoney as DollarIcon,
    CheckCircle as CheckCircleIcon,
    HighlightOff as XCircleIcon,
} from "@mui/icons-material";
import axios from "axios";
import { CONFIG } from "../config";

export function AuctionManagement() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [auctions, setAuctions] = useState(null);
    const getAuctions = () => {
        axios.get(`${CONFIG.url}/product`)
            .then(res => {
                setAuctions(res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }
    const getStatusInfo = (status) => {
        const map = {
            active: { label: "Activa", color: "success", icon: <CheckCircleIcon fontSize="small" /> },
            paused: { label: "Pausada", color: "warning", icon: <PauseIcon fontSize="small" /> },
            scheduled: { label: "Programada", color: "info", icon: <CalendarIcon fontSize="small" /> },
            ended: { label: "Finalizada", color: "default", icon: <XCircleIcon fontSize="small" /> },
        };
        return map[status] || map.active;
    };

    const getTimeRemaining = (endTime) => {
        const now = new Date();
        const end = new Date(endTime);
        const diff = end - now;
        if (diff <= 0) return "Finalizada";
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    const filteredAuctions = useMemo(() => {
        if (!auctions) return [];
        return auctions.filter((a) => {
            const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = filterStatus === "all" || a.status === filterStatus;
            return matchesSearch && matchesFilter;
        });
    }, [auctions, searchTerm, filterStatus]);


    const handleAction = (action, auctionId) => {
        // Aquí conectarías con tu backend / sockets
        console.log(action, auctionId);
    };
    useEffect(() => {
        console.log('getAuctions')
        getAuctions()
    }, [])
    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
            {/* Header */}
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#fff", borderBottom: 1, borderColor: "divider" }}>
                <Toolbar sx={{ justifyContent: "space-between" }}>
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
                            Gestión de Subastas
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Administra y controla todas tus subastas
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate("/admin/register")}
                        sx={{
                            textTransform: "none",
                            fontWeight: 700,
                            borderRadius: 2,
                            background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                            "&:hover": { background: "linear-gradient(90deg, #673AB7, #D81B60)" },
                        }}
                    >
                        Nueva Subasta
                    </Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ py: 4 }}>
                {/* Stats */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                    <Grid item xs={12} md={3}>
                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Total Subastas
                                    </Typography>
                                    <Typography variant="h5" fontWeight={800}>
                                        {/* {stats.total} */}
                                    </Typography>
                                </Box>
                                <TrendingUpIcon color="primary" />
                            </Stack>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Activas
                                    </Typography>
                                    <Typography variant="h5" fontWeight={800} color="success.main">
                                        {/* {stats.active} */}
                                    </Typography>
                                </Box>
                                <CheckCircleIcon color="success" />
                            </Stack>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Programadas
                                    </Typography>
                                    <Typography variant="h5" fontWeight={800} color="info.main">
                                        {/* {stats.scheduled} */}
                                    </Typography>
                                </Box>
                                <CalendarIcon color="info" />
                            </Stack>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Ingresos Totales
                                    </Typography>
                                    <Typography variant="h5" fontWeight={800} color="error.main">
                                        {/* S/. {stats.totalRevenue.toLocaleString()} */}
                                    </Typography>
                                </Box>
                                <DollarIcon color="error" />
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Filtros */}
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 3 }}>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                        <TextField
                            fullWidth
                            placeholder="Buscar subastas..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Stack direction="row" spacing={1} alignItems="center">
                            <Select
                                size="medium"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                            >
                                <MenuItem value="all">Todos los estados</MenuItem>
                                <MenuItem value="active">Activas</MenuItem>
                                <MenuItem value="paused">Pausadas</MenuItem>
                                <MenuItem value="scheduled">Programadas</MenuItem>
                                <MenuItem value="ended">Finalizadas</MenuItem>
                            </Select>
                            <Button variant="outlined" startIcon={<FilterListIcon />}>
                                Filtros
                            </Button>
                        </Stack>
                    </Stack>
                </Paper>

                {/* Tabla */}
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: "grey.50" }}>
                                <TableCell>Producto</TableCell>
                                <TableCell>Estado</TableCell>
                                <TableCell>Precio Actual</TableCell>
                                <TableCell>Tiempo Restante</TableCell>
                                <TableCell>Participantes</TableCell>
                                <TableCell>Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        {
                            auctions && (
                                <TableBody>
                                    {filteredAuctions.map((auction) => {
                                        const statusInfo = getStatusInfo(auction.status);
                                        return (
                                            <TableRow hover key={auction.id}>
                                                <TableCell>
                                                    <Stack direction="row" spacing={2} alignItems="center">
                                                        <Avatar
                                                            variant="rounded"
                                                            src={auction.image}
                                                            sx={{ width: 56, height: 56 }}
                                                        />
                                                        <Box>
                                                            <Typography fontWeight={700}>{auction.title}</Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {auction.category}
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </TableCell>

                                                <TableCell>
                                                    <Chip
                                                        size="small"
                                                        icon={statusInfo.icon}
                                                        color={statusInfo.color}
                                                        label={statusInfo.label}
                                                        sx={{ color: statusInfo.color === "default" ? "text.primary" : "#fff" }}
                                                    />
                                                </TableCell>

                                                <TableCell>
                                                    <Typography fontWeight={700}>S/. {auction.currentPrice}</Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Inicial: S/. {auction.startPrice}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <ClockIcon fontSize="small" color="action" />
                                                        <Typography>{getTimeRemaining(auction.endTime)}</Typography>
                                                    </Stack>
                                                </TableCell>

                                                <TableCell>
                                                    <Stack spacing={0.5}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <UsersIcon fontSize="small" color="action" />
                                                            <Typography variant="body2">{auction.bidders} ofertas</Typography>
                                                        </Stack>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <VisibilityIcon fontSize="small" color="action" />
                                                            <Typography variant="body2">{auction.watchers} viendo</Typography>
                                                        </Stack>
                                                    </Stack>
                                                </TableCell>

                                                <TableCell>
                                                    <Stack direction="row" spacing={1}>
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            startIcon={<VisibilityIcon />}
                                                            onClick={() => navigate(`/admin/view/${auction._id}`)}
                                                        >
                                                            Ver
                                                        </Button>
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            startIcon={<EditIcon />}
                                                            onClick={() => handleAction("edit", auction.id)}
                                                        >
                                                            Editar
                                                        </Button>
                                                        {auction.status === "active" ? (
                                                            <Button
                                                                size="small"
                                                                variant="outlined"
                                                                startIcon={<PauseIcon />}
                                                                onClick={() => handleAction("pause", auction.id)}
                                                            >
                                                                Pausar
                                                            </Button>
                                                        ) : auction.status === "paused" ? (
                                                            <Button
                                                                size="small"
                                                                variant="outlined"
                                                                startIcon={<PlayIcon />}
                                                                onClick={() => handleAction("resume", auction.id)}
                                                            >
                                                                Reanudar
                                                            </Button>
                                                        ) : null}
                                                        <Button
                                                            size="small"
                                                            color="error"
                                                            variant="outlined"
                                                            startIcon={<DeleteIcon />}
                                                            onClick={() => handleAction("delete", auction.id)}
                                                        >
                                                            Eliminar
                                                        </Button>
                                                    </Stack>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            )
                        }
                    </Table>
                </TableContainer>

                {/* Empty state */}
                {filteredAuctions.length === 0 && (
                    <Card variant="outlined" sx={{ mt: 3, borderRadius: 2 }}>
                        <CardContent sx={{ textAlign: "center", py: 6 }}>
                            <XCircleIcon sx={{ fontSize: 48, color: "text.disabled", mb: 1 }} />
                            <Typography variant="h6" fontWeight={700} gutterBottom>
                                No se encontraron subastas
                            </Typography>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                Intenta ajustar los filtros o crear una nueva subasta
                            </Typography>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                sx={{ mt: 1, background: "linear-gradient(90deg, #7C4DFF, #E040FB)" }}
                            >
                                Crear primera subasta
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </Container>
        </Box>
    );
}
