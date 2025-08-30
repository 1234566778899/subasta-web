// AdminAuctionView.jsx – MUI v5 (Angular Material style)
// Requiere: @mui/material @mui/icons-material react-router-dom

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Container,
    Box,
    Typography,
    IconButton,
    Button,
    Grid,
    Paper,
    Stack,
    Avatar,
    Chip,
    Tabs,
    Tab,
    Divider,
    Card,
    CardContent,
} from "@mui/material";
import {
    ArrowBack as ArrowBackIcon,
    Edit as EditIcon,
    Pause as PauseIcon,
    PlayArrow as PlayIcon,
    Stop as StopIcon,
    Visibility as VisibilityIcon,
    People as UsersIcon,
    AccessTime as ClockIcon,
    AttachMoney as MoneyIcon,
    TrendingUp as TrendingUpIcon,
    WarningAmber as WarningIcon,
    Shield as ShieldIcon,
    Block as BanIcon,
    CheckCircle as CheckIcon,
    Timeline as ActivityIcon,
    ChatBubbleOutline as MessageIcon,
    Description as FileTextIcon,
    Settings as SettingsIcon,
    Download as DownloadIcon,
    Refresh as RefreshIcon,
    EmojiEvents as AwardIcon,
    Flag as FlagIcon,
    Verified as VerifiedIcon,
    MailOutline as MailIcon,
    Phone as PhoneIcon,
} from "@mui/icons-material";
import axios from "axios";
import { CONFIG } from "../config";

export function AdminAuctionView() {
    const navigate = useNavigate();
    const [isLive, setIsLive] = useState(true);
    const [tab, setTab] = useState("overview");
    const [auction, setAuction] = useState(null);
    const { id } = useParams();
    const getAuction = () => {
        axios.get(`${CONFIG.url}/product/${id}`)
            .then(res => {
                setAuction(res.data)
            })
            .catch(error => {
                console.log(error)
            })
    }
    useEffect(() => {
        getAuction()
    }, [])
    // const auction = {
    //     id: 1,
    //     title: "iPhone 15 Pro Max 256GB Titanium Natural",
    //     description:
    //         "Completamente nuevo, en caja sellada. Incluye todos los accesorios originales. Garantía de fábrica vigente.",
    //     category: "Electrónicos",
    //     condition: "Nuevo",
    //     seller: {
    //         id: 123,
    //         username: "tech_seller_pro",
    //         email: "seller@email.com",
    //         phone: "+51 999 888 777",
    //         rating: 4.8,
    //         sales: 156,
    //         verified: true,
    //     },
    //     currentPrice: 2850,
    //     startPrice: 1200,
    //     reservePrice: 2500,
    //     buyNowPrice: 3200,
    //     startTime: "2025-08-17T10:00:00",
    //     endTime: "2025-08-20T22:00:00",
    //     status: "active",
    //     totalBids: 67,
    //     uniqueBidders: 23,
    //     watchers: 145,
    //     views: 1247,
    //     images: [
    //         "https://oechsle.vteximg.com.br/arquivos/ids/12372376/imageUrl_1.jpg?v=638037281304870000",
    //         "https://home.ripley.com.pe/Attachment/WOP_5/2020318801197/2020318801197_2.jpg",
    //     ],
    //     featured: true,
    //     autoExtend: true,
    // };

    const bids = [
        {
            id: 1,
            user: "collector_pro",
            amount: 2850,
            time: "14:23:45",
            userInfo: { verified: true, rating: 4.9, bids: 234 },
            isValid: true,
            isWinning: true,
        },
        {
            id: 2,
            user: "tech_enthusiast",
            amount: 2820,
            time: "14:22:15",
            userInfo: { verified: true, rating: 4.6, bids: 89 },
            isValid: true,
            isWinning: false,
        },
        {
            id: 3,
            user: "gadget_lover",
            amount: 2800,
            time: "14:20:30",
            userInfo: { verified: false, rating: 4.2, bids: 12 },
            isValid: true,
            isWinning: false,
        },
        {
            id: 4,
            user: "suspicious_user",
            amount: 2780,
            time: "14:18:00",
            userInfo: { verified: false, rating: 3.1, bids: 3 },
            isValid: false,
            isWinning: false,
            flagged: true,
        },
        {
            id: 5,
            user: "mobile_collector",
            amount: 2750,
            time: "14:15:22",
            userInfo: { verified: true, rating: 4.7, bids: 167 },
            isValid: true,
            isWinning: false,
        },
    ];

    const activityLog = [
        { time: "14:23:45", action: "Nueva oferta", details: "collector_pro pujó S/. 2,850", type: "bid" },
        { time: "14:22:15", action: "Nueva oferta", details: "tech_enthusiast pujó S/. 2,820", type: "bid" },
        { time: "14:20:30", action: "Nueva oferta", details: "gadget_lover pujó S/. 2,800", type: "bid" },
        { time: "14:18:00", action: "Oferta marcada", details: "Oferta de suspicious_user marcada para revisión", type: "warning" },
        { time: "14:15:22", action: "Nueva oferta", details: "mobile_collector pujó S/. 2,750", type: "bid" },
        { time: "14:10:00", action: "Usuario bloqueado", details: "fake_bidder_01 fue removido de la subasta", type: "admin" },
        { time: "14:05:30", action: "Extensión automática", details: "Subasta extendida 5 minutos", type: "system" },
    ];

    const getTimeRemaining = () => {
        const now = new Date();
        const end = new Date(auction.endTime);
        const diff = end - now;
        if (diff <= 0) return "Finalizada";
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        return `${hours}h ${minutes}m ${seconds}s`;
    };

    const handleAuctionAction = (action) => {
        console.log("Admin action:", action);
        if (action === "pause") setIsLive(false);
        if (action === "resume") setIsLive(true);
    };

    const handleBidAction = (bidId, action) => {
        console.log("Bid action:", action, "on bid", bidId);
    };

    const StatusPill = ({ live }) => (
        <Stack direction="row" spacing={1} alignItems="center" sx={{
            px: 1.5, py: 0.75, borderRadius: 2,
            bgcolor: live ? 'success.100' : 'grey.100',
            color: live ? 'success.main' : 'text.secondary',
        }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: live ? 'success.main' : 'text.disabled' }} />
            <Typography variant="body2" fontWeight={700}>{live ? 'EN VIVO' : 'INACTIVA'}</Typography>
        </Stack>
    );

    const tabIndex = useMemo(() => ({ overview: 0, bids: 1, activity: 2, settings: 3 }[tab] ?? 0), [tab]);

    const TabPanel = ({ value, index, children }) => (
        <div role="tabpanel" hidden={value !== index}>{value === index && <Box sx={{ pt: 2 }}>{children}</Box>}</div>
    );

    return auction && (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Header */}
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: '#fff', borderBottom: 1, borderColor: 'divider' }}>
                <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <IconButton onClick={() => navigate('/admin')}><ArrowBackIcon /></IconButton>
                        <Box>
                            <Typography variant="h6" fontWeight={800}>Panel Administrativo</Typography>
                            <Typography variant="caption" color="text.secondary">ID: {auction.id} • {auction.status}</Typography>
                        </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <StatusPill live={isLive} />
                        <Button startIcon={<EditIcon />} variant="outlined" onClick={() => handleAuctionAction('edit')}>Editar</Button>
                        {auction.status === 'active' ? (
                            <Button startIcon={<PauseIcon />} color="warning" variant="outlined" onClick={() => handleAuctionAction('pause')}>Pausar</Button>
                        ) : (
                            <Button startIcon={<PlayIcon />} color="success" variant="outlined" onClick={() => handleAuctionAction('resume')}>Reanudar</Button>
                        )}
                        <Button startIcon={<StopIcon />} color="error" variant="contained" onClick={() => handleAuctionAction('end')}>Finalizar</Button>
                    </Stack>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ py: 3 }}>
                {/* Stats */}
                <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={12} sm={6} md={2.4}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                            <MoneyIcon sx={{ color: 'success.main', mb: 1 }} />
                            <Typography variant="body2" color="text.secondary">Precio Actual</Typography>
                            <Typography variant="h6" fontWeight={800} color="success.main">S/. {auction.currentPrice.toLocaleString()}</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={2.4}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                            <TrendingUpIcon color="primary" sx={{ mb: 1 }} />
                            <Typography variant="body2" color="text.secondary">Total Ofertas</Typography>
                            <Typography variant="h6" fontWeight={800} color="primary.main">{auction.totalBids}</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={2.4}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                            <UsersIcon color="info" sx={{ mb: 1 }} />
                            <Typography variant="body2" color="text.secondary">Participantes</Typography>
                            <Typography variant="h6" fontWeight={800} color="info.main">{auction.uniqueBidders}</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={2.4}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                            <VisibilityIcon color="error" sx={{ mb: 1 }} />
                            <Typography variant="body2" color="text.secondary">Espectadores</Typography>
                            <Typography variant="h6" fontWeight={800} color="error.main">{auction.watchers}</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={2.4}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                            <ClockIcon sx={{ color: 'warning.main', mb: 1 }} />
                            <Typography variant="body2" color="text.secondary">Tiempo Restante</Typography>
                            <Typography variant="subtitle1" fontWeight={800} color="warning.main">{getTimeRemaining()}</Typography>
                        </Paper>
                    </Grid>
                </Grid>

                <Grid container spacing={3}>
                    {/* Main */}
                    <Grid item xs={12} lg={8}>
                        {/* Product */}
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                            <Stack direction="row" spacing={2}>
                                <Avatar src={auction.images[0]} variant="rounded" sx={{ width: 96, height: 96 }} />
                                <Box flex={1}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                        <Typography variant="h6" fontWeight={800}>{auction.title}</Typography>
                                        {auction.featured && (
                                            <Chip size="small" icon={<AwardIcon />} color="warning" label="Destacada" />
                                        )}
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{auction.description}</Typography>
                                    <Grid container spacing={2} sx={{ mt: 2 }}>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="caption" color="text.secondary">Categoría</Typography>
                                            <Typography variant="body2">{auction.category}</Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="caption" color="text.secondary">Condición</Typography>
                                            <Typography variant="body2">{auction.condition}</Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="caption" color="text.secondary">Precio inicial</Typography>
                                            <Typography variant="body2">S/. {auction.startPrice.toLocaleString()}</Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="caption" color="text.secondary">Precio reserva</Typography>
                                            <Typography variant="body2">S/. {auction.reservePrice.toLocaleString()}</Typography>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Stack>
                        </Paper>

                        {/* Seller */}
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                            <Typography variant="subtitle1" fontWeight={800} gutterBottom>Información del Vendedor</Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar sx={{ bgcolor: 'primary.main' }}>
                                    {auction.seller ? auction.seller.username.charAt(0).toUpperCase() : ''}
                                </Avatar>
                                <Box flex={1}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Typography fontWeight={700}>{auction.seller ? auction.seller.username : ''}</Typography>
                                        {auction.seller && auction.seller.verified && <VerifiedIcon fontSize="small" color="success" />}
                                        <Typography variant="body2" color="text.secondary">★ {auction.seller ? auction.seller.rating : ''}</Typography>
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary">{auction.seller ? auction.seller.sales : ''} ventas completadas</Typography>
                                </Box>
                                <Stack direction="row" spacing={1}>
                                    <IconButton color="primary"><MailIcon /></IconButton>
                                    <IconButton color="success"><PhoneIcon /></IconButton>
                                </Stack>
                            </Stack>
                        </Paper>

                        {/* Tabs */}
                        <Paper variant="outlined" sx={{ borderRadius: 2 }}>
                            <Tabs
                                value={tabIndex}
                                onChange={(_, i) => setTab(['overview', 'bids', 'activity', 'settings'][i])}
                                variant="scrollable"
                                scrollButtons
                                allowScrollButtonsMobile
                            >
                                <Tab icon={<VisibilityIcon />} iconPosition="start" label="Resumen" />
                                <Tab icon={<TrendingUpIcon />} iconPosition="start" label="Ofertas" />
                                <Tab icon={<ActivityIcon />} iconPosition="start" label="Actividad" />
                                <Tab icon={<SettingsIcon />} iconPosition="start" label="Configuración" />
                            </Tabs>
                            <Divider />
                            <Box sx={{ p: 3 }}>
                                {/* Overview */}
                                <TabPanel value={tabIndex} index={0}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Typography variant="subtitle2" gutterBottom>Progreso de la Subasta</Typography>
                                            <Stack spacing={1.5}>
                                                <Box>
                                                    <Stack direction="row" justifyContent="space-between">
                                                        <Typography variant="caption" color="text.secondary">Progreso del precio</Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {Math.round((auction.currentPrice / auction.buyNowPrice) * 100)}%
                                                        </Typography>
                                                    </Stack>
                                                    <Box sx={{ mt: 0.5, height: 8, bgcolor: 'grey.200', borderRadius: 999 }}>
                                                        <Box sx={{ height: 8, width: `${(auction.currentPrice / auction.buyNowPrice) * 100}%`, borderRadius: 999, background: 'linear-gradient(90deg, #7C4DFF, #E040FB)' }} />
                                                    </Box>
                                                </Box>
                                                <Grid container spacing={1}>
                                                    <Grid item xs={6}>
                                                        <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                                                            <Typography variant="caption" color="text.secondary">Vistas totales</Typography>
                                                            <Typography fontWeight={800}>{auction.watchers.toLocaleString()}</Typography>
                                                        </Paper>
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                                                            <Typography variant="caption" color="text.secondary">Tasa conversión</Typography>
                                                            <Typography fontWeight={800}>{((auction.uniqueBidders / auction.watchers) * 100).toFixed(1)}%</Typography>
                                                        </Paper>
                                                    </Grid>
                                                </Grid>
                                            </Stack>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Typography variant="subtitle2" gutterBottom>Configuración Actual</Typography>
                                            <Stack spacing={1}>
                                                <Stack direction="row" justifyContent="space-between">
                                                    <Typography variant="body2">Auto-extensión</Typography>
                                                    <Typography variant="body2" color={auction.autoExtend ? 'success.main' : 'text.secondary'}>
                                                        {auction.autoExtend ? 'Activada' : 'Desactivada'}
                                                    </Typography>
                                                </Stack>
                                                <Stack direction="row" justifyContent="space-between">
                                                    <Typography variant="body2">Destacada</Typography>
                                                    <Typography variant="body2" color={auction.featured ? 'success.main' : 'text.secondary'}>
                                                        {auction.featured ? 'Sí' : 'No'}
                                                    </Typography>
                                                </Stack>
                                                <Stack direction="row" justifyContent="space-between">
                                                    <Typography variant="body2">Precio reserva</Typography>
                                                    <Typography variant="body2" color={auction.currentPrice >= auction.reservePrice ? 'success.main' : 'warning.main'}>
                                                        {auction.currentPrice >= auction.reservePrice ? 'Alcanzado' : 'Pendiente'}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </TabPanel>

                                {/* Bids */}
                                <TabPanel value={tabIndex} index={1}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                        <Typography fontWeight={700}>Ofertas Recientes</Typography>
                                        <Button size="small" startIcon={<RefreshIcon />}>Actualizar</Button>
                                    </Stack>
                                    <Stack spacing={1.5}>
                                        {bids.map((bid) => (
                                            <Paper key={bid.id} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: bid.isWinning ? 'success.50' : (bid.flagged ? 'error.50' : 'background.paper'), borderColor: bid.isWinning ? 'success.light' : (bid.flagged ? 'error.light' : 'divider') }}>
                                                <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }} justifyContent="space-between" spacing={2}>
                                                    <Stack direction="row" spacing={2} alignItems="center">
                                                        <Avatar>{bid.user.charAt(0).toUpperCase()}</Avatar>
                                                        <Box>
                                                            <Stack direction="row" spacing={1} alignItems="center">
                                                                <Typography fontWeight={700}>{bid.user}</Typography>
                                                                {bid.userInfo.verified && <VerifiedIcon color="success" fontSize="small" />}
                                                                {bid.flagged && <FlagIcon color="error" fontSize="small" />}
                                                                {bid.isWinning && <Chip size="small" color="success" label="Ganando" />}
                                                            </Stack>
                                                            <Stack direction="row" spacing={2}>
                                                                <Typography variant="body2" color="text.secondary">★ {bid.userInfo.rating}</Typography>
                                                                <Typography variant="body2" color="text.secondary">{bid.userInfo.bids} ofertas</Typography>
                                                                <Typography variant="body2" color="text.secondary">{bid.time}</Typography>
                                                            </Stack>
                                                        </Box>
                                                    </Stack>

                                                    <Stack direction="row" spacing={2} alignItems="center">
                                                        <Typography fontWeight={800} color={bid.isWinning ? 'success.main' : 'text.primary'}>
                                                            S/. {bid.amount.toLocaleString()}
                                                        </Typography>
                                                        <Stack direction="row" spacing={1}>
                                                            {bid.flagged && (
                                                                <>
                                                                    <IconButton color="success" size="small" onClick={() => handleBidAction(bid.id, 'approve')}><CheckIcon /></IconButton>
                                                                    <IconButton color="error" size="small" onClick={() => handleBidAction(bid.id, 'reject')}><BanIcon /></IconButton>
                                                                </>
                                                            )}
                                                            <IconButton color="warning" size="small" onClick={() => handleBidAction(bid.id, 'flag')}><FlagIcon /></IconButton>
                                                        </Stack>
                                                    </Stack>
                                                </Stack>
                                            </Paper>
                                        ))}
                                    </Stack>
                                </TabPanel>

                                {/* Activity */}
                                <TabPanel value={tabIndex} index={2}>
                                    <Typography fontWeight={700} sx={{ mb: 1 }}>Log de Actividad</Typography>
                                    <Stack spacing={1}>
                                        {activityLog.map((log, i) => (
                                            <Paper key={i} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                                                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                                                    {log.type === 'bid' && <TrendingUpIcon color="success" fontSize="small" />}
                                                    {log.type === 'warning' && <WarningIcon color="warning" fontSize="small" />}
                                                    {log.type === 'admin' && <ShieldIcon color="error" fontSize="small" />}
                                                    {log.type === 'system' && <SettingsIcon color="info" fontSize="small" />}
                                                    <Box flex={1}>
                                                        <Stack direction="row" justifyContent="space-between">
                                                            <Typography fontWeight={700}>{log.action}</Typography>
                                                            <Typography variant="body2" color="text.secondary">{log.time}</Typography>
                                                        </Stack>
                                                        <Typography variant="body2" color="text.secondary">{log.details}</Typography>
                                                    </Box>
                                                </Stack>
                                            </Paper>
                                        ))}
                                    </Stack>
                                </TabPanel>

                                {/* Settings */}
                                <TabPanel value={tabIndex} index={3}>
                                    <Typography fontWeight={700} sx={{ mb: 2 }}>Configuración Administrativa</Typography>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Stack spacing={1.5}>
                                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                    <Typography>Auto-extensión</Typography>
                                                    <Chip label={auction.autoExtend ? 'Activada' : 'Desactivada'} color={auction.autoExtend ? 'success' : 'default'} size="small" />
                                                </Stack>
                                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                    <Typography>Destacar subasta</Typography>
                                                    <Chip label={auction.featured ? 'Sí' : 'No'} color={auction.featured ? 'success' : 'default'} size="small" />
                                                </Stack>
                                            </Stack>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Stack spacing={1.5}>
                                                <Button variant="outlined" startIcon={<DownloadIcon />}>Exportar datos</Button>
                                                <Button variant="outlined" startIcon={<FileTextIcon />}>Generar reporte</Button>
                                            </Stack>
                                        </Grid>
                                    </Grid>
                                </TabPanel>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Sidebar */}
                    <Grid item xs={12} lg={4}>
                        {/* Quick Actions */}
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                            <Typography variant="subtitle1" fontWeight={800} gutterBottom>Acciones Rápidas</Typography>
                            <Stack spacing={1.5}>
                                <Button startIcon={<ClockIcon />} variant="contained" color="success" onClick={() => handleAuctionAction('extend')}>Extender tiempo</Button>
                                <Button startIcon={<AwardIcon />} variant="contained" color="warning" onClick={() => handleAuctionAction('feature')}>Destacar subasta</Button>
                                <Button startIcon={<MessageIcon />} variant="contained" onClick={() => handleAuctionAction('message')}>Mensaje masivo</Button>
                            </Stack>
                        </Paper>

                        {/* Alerts */}
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                            <Typography variant="subtitle1" fontWeight={800} gutterBottom>Alertas</Typography>
                            <Stack spacing={1.5}>
                                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                                    <CardContent sx={{ py: 1.5 }}>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                            <WarningIcon color="warning" fontSize="small" />
                                            <Typography variant="body2" fontWeight={700}>Oferta sospechosa</Typography>
                                        </Stack>
                                        <Typography variant="caption" color="text.secondary">suspicious_user necesita revisión</Typography>
                                    </CardContent>
                                </Card>
                                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                                    <CardContent sx={{ py: 1.5 }}>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                            <ActivityIcon color="info" fontSize="small" />
                                            <Typography variant="body2" fontWeight={700}>Alta actividad</Typography>
                                        </Stack>
                                        <Typography variant="caption" color="text.secondary">15 ofertas en los últimos 10 min</Typography>
                                    </CardContent>
                                </Card>
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
