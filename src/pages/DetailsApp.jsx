// DetailsApp – versión con Material UI (similar a Angular Material)
// Paquetes necesarios:
// npm i @mui/material @mui/icons-material @emotion/react @emotion/styled
// (Opcional) npm i @mui/lab

import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  ImageList,
  ImageListItem,
  Button,
  ButtonGroup,
  TextField,
  InputAdornment,
  Chip,
  Paper,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Box,
  Tooltip,
  Badge,
} from "@mui/material";
import {
  ArrowBack,
  Gavel,
  Favorite,
  FavoriteBorder,
  Share,
  Visibility,
  AccessTime,
  TrendingUp,
  Group,
} from "@mui/icons-material";
import axios from "axios";
import { CONFIG } from "../config";
import { AuthContext } from "../contexts/AuthContextApp";
import LoginModal from "../components/LoginModal";

export default function DetailsApp() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [bidAmount, setBidAmount] = useState("");
  const [isWatching, setIsWatching] = useState(false);
  const [open, setOpen] = useState(false);
  const [product, setproduct] = useState(null);
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const recentBids = [
    { user: "user_3875", amount: 950, time: "Ahora", isHighest: true },
    { user: "bid_master", amount: 920, time: "2 min", isHighest: false },
    { user: "tech_lover", amount: 890, time: "5 min", isHighest: false },
    { user: "auction_pro", amount: 860, time: "8 min", isHighest: false },
    { user: "smart_buyer", amount: 830, time: "12 min", isHighest: false },
  ];
  const getProduct = () => {
    axios.get(`${CONFIG.url}/product/${id}`)
      .then(res => {
        setproduct(res.data);
      })
      .catch(err => {
        console.log(err);
      })
  }
  const quickBidAmounts = [10, 25, 50];

  const minNextBid = useMemo(() => {
    if (!product) return null;
    return product.currentPrice + 1, [product]
  });

  const handleQuickBid = (amount) => {
    setBidAmount((prev) => {
      const current = parseInt(prev || "" + product.currentPrice, 10);
      const base = Number.isNaN(current) ? product.currentPrice : current;
      return String(base + amount);
    });
  };

  const handleBid = () => {
    if (!user) {
      setOpen(true);
      return;
    }
    const value = parseInt(bidAmount, 10);
    if (Number.isNaN(value) || value < minNextBid) {
      alert(`La puja mínima es S/. ${minNextBid}`);
      return;
    }

  };
  useEffect(() => {
    getProduct();
  }, [])
  return product && (
    <>
      <LoginModal open={open} onClose={() => setOpen(false)} />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: "#fff",
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Toolbar sx={{ gap: 1 }}>
            <Tooltip title="Volver">
              <IconButton edge="start" onClick={() => navigate("/home")}>
                <ArrowBack />
              </IconButton>
            </Tooltip>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  background: "linear-gradient(90deg, #5E35B1, #D81B60)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Live Auction
              </Typography>
            </Box>

            <Box sx={{ flex: 1 }} />

            <Chip
              variant="outlined"
              icon={<Visibility />}
              label={<Box component="span">47 viendo</Box>}
              sx={{ mr: 1 }}
            />

            <Tooltip title={isWatching ? "Dejar de seguir" : "Seguir subasta"}>
              <IconButton onClick={() => setIsWatching((v) => !v)}>
                {isWatching ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Compartir">
              <IconButton>
                <Share />
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Stack spacing={3}>
                <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                  <Box sx={{ p: 2, display: "flex", justifyContent: "center" }}>
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: "top", horizontal: "left" }}
                      badgeContent={
                        <Chip
                          size="small"
                          icon={<AccessTime />}
                          label="02:05:23"
                          color="secondary"
                          sx={{ color: "#fff" }}
                        />
                      }
                    >
                      <CardMedia
                        component="img"
                        image={product.images[selectedImage]}
                        alt="producto"
                        sx={{
                          width: 360,
                          height: 360,
                          borderRadius: 2,
                          objectFit: "cover",
                        }}
                      />
                    </Badge>
                  </Box>

                  <Divider />

                  <Box sx={{ p: 2 }}>
                    <ImageList cols={4} gap={8} sx={{ m: 0 }}>
                      {product.images.map((img, idx) => (
                        <ImageListItem key={idx}>
                          <Card
                            onClick={() => setSelectedImage(idx)}
                            sx={{
                              cursor: "pointer",
                              border: 2,
                              borderColor: selectedImage === idx ? "primary.main" : "transparent",
                              borderRadius: 2,
                              overflow: "hidden",
                            }}
                          >
                            <CardMedia component="img" image={img} alt={`vista ${idx + 1}`} sx={{ height: 80 }} />
                          </Card>
                        </ImageListItem>
                      ))}
                    </ImageList>
                  </Box>
                </Card>

                <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                  <CardContent>
                    <Typography variant="h5" fontWeight={800} gutterBottom>
                      {product.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      {product.subtitle}
                    </Typography>

                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item xs={12} sm={6}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: "center", borderRadius: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Precio actual
                          </Typography>
                          <Typography variant="h4" color="primary" fontWeight={800}>
                            S/. {product.currentPrice}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Paper variant="outlined" sx={{ p: 2, textAlign: "center", borderRadius: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Precio inicial
                          </Typography>
                          <Typography variant="h6" sx={{ textDecoration: "line-through" }}>
                            S/. {product.startPrice}
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>

            {/* Columna derecha: Puja + lista de ofertas + stats */}
            <Grid item xs={12} md={6}>
              <Stack spacing={3}>
                <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                      <TrendingUp color="primary" />
                      <Typography variant="h6" fontWeight={800}>
                        Realizar una oferta
                      </Typography>
                    </Stack>

                    <Stack spacing={2}>
                      <TextField
                        type="number"
                        label={`Oferta (mín. S/. ${minNextBid})`}
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        fullWidth
                        InputProps={{
                          startAdornment: <InputAdornment position="start">S/.</InputAdornment>,
                        }}
                      />

                      <ButtonGroup fullWidth variant="outlined">
                        {quickBidAmounts.map((amount) => (
                          <Button key={amount} onClick={() => handleQuickBid(amount)} startIcon={<Gavel fontSize="small" />}>
                            +{amount}
                          </Button>
                        ))}
                      </ButtonGroup>

                      <Button
                        size="large"
                        variant="contained"
                        onClick={handleBid}
                        startIcon={<Gavel />}
                        sx={{
                          py: 1.2,
                          fontWeight: 700,
                          background: "linear-gradient(90deg, #7C4DFF, #E040FB)",
                        }}
                      >
                        Realizar oferta
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>

                <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                      <Group color="primary" />
                      <Typography variant="h6" fontWeight={800}>
                        Ofertas recientes
                      </Typography>
                    </Stack>

                    <List sx={{ maxHeight: 380, overflow: "auto" }}>
                      {recentBids.map((bid, idx) => (
                        <ListItem
                          key={idx}
                          sx={{
                            border: 1,
                            borderColor: bid.isHighest ? "success.light" : "divider",
                            bgcolor: bid.isHighest ? "success.50" : "background.paper",
                            borderRadius: 2,
                            mb: 1,
                          }}
                          secondaryAction={
                            <Typography fontWeight={800} color={bid.isHighest ? "success.main" : "text.primary"}>
                              S/. {bid.amount}
                            </Typography>
                          }
                        >
                          <ListItemAvatar>
                            <Avatar>{bid.user[0].toUpperCase()}</Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography fontWeight={700}>{bid.user}</Typography>
                                {bid.isHighest && <Chip size="small" color="success" label="Ganando" />}
                              </Stack>
                            }
                            secondary={<Typography color="text.secondary">{bid.time}</Typography>}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}