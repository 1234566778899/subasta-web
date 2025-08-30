// AddAuctionForm.jsx – MUI v5 (Angular Material style)
// Requiere: @mui/material @mui/icons-material react-router-dom

import React, { useMemo, useState } from "react";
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
    Select,
    MenuItem,
    Chip,
    IconButton,
    ImageList,
    ImageListItem,
    Checkbox,
    FormControlLabel,
    Stepper,
    Step,
    StepLabel,
    Divider,
    InputAdornment,
} from "@mui/material";
import {
    ArrowBack as ArrowBackIcon,
    Upload as UploadIcon,
    CalendarMonth as CalendarIcon,
    AccessTime as ClockIcon,
    AttachMoney as MoneyIcon,
    Inventory2 as PackageIcon,
    PhotoCamera as CameraIcon,
    Settings as SettingsIcon,
    Visibility as EyeIcon,
    Save as SaveIcon,
    Add as AddIcon,
    Close as CloseIcon,
    CheckCircle as CheckCircleIcon,
    Info as InfoIcon,
} from "@mui/icons-material";
import axios from "axios";
import { CONFIG } from "../config";

export function AddAuctionForm() {
    const navigate = useNavigate();

    const [currentStep, setCurrentStep] = useState(0);
    const [dragOver, setDragOver] = useState(false);
    const [errors, setErrors] = useState({});
    const [newTag, setNewTag] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        // category: "",
        // condition: "new",
        startPrice: "",
        reservePrice: "",
        buyNowPrice: "",
        startDate: "",
        startTime: "",
        duration: "7",
        images: [],
        tags: [],
        shippingInfo: "",
        returnPolicy: "",
        paymentMethods: ["credit_card", "paypal"],
        autoExtend: true,
        featured: false,
    });

    const steps = useMemo(
        () => [
            { id: 0, title: "Información Básica", icon: <PackageIcon /> },
            { id: 1, title: "Imágenes", icon: <CameraIcon /> },
            { id: 2, title: "Precios y Timing", icon: <MoneyIcon /> },
            { id: 3, title: "Configuración", icon: <SettingsIcon /> },
            { id: 4, title: "Revisión", icon: <EyeIcon /> },
        ],
        []
    );

    // const categories = [
    //     "Electrónicos",
    //     "Ropa y Moda",
    //     "Hogar y Jardín",
    //     "Deportes",
    //     "Automóviles",
    //     "Libros",
    //     "Arte y Antigüedades",
    //     "Juguetes",
    //     "Música",
    //     "Salud y Belleza",
    //     "Otros",
    // ];

    const conditions = [
        { value: "new", label: "Nuevo" },
        { value: "like_new", label: "Como nuevo" },
        { value: "good", label: "Buen estado" },
        { value: "fair", label: "Estado regular" },
        { value: "poor", label: "Necesita reparación" },
    ];

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
    };

    const handleImageUpload = (files) => {
        const newImages = Array.from(files).map((file) => ({
            id: Date.now() + Math.random(),
            file,
            url: URL.createObjectURL(file),
            isPrimary: formData.images.length === 0,
        }));
        setFormData((prev) => ({
            ...prev,
            images: [...prev.images, ...newImages].slice(0, 8),
        }));
        if (errors.images) setErrors((prev) => ({ ...prev, images: null }));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleImageUpload(e.dataTransfer.files);
    };

    const removeImage = (imageId) => {
        setFormData((prev) => {
            const updated = prev.images.filter((img) => img.id !== imageId);
            if (updated.length > 0 && !updated.some((img) => img.isPrimary)) {
                updated[0].isPrimary = true;
            }
            return { ...prev, images: updated };
        });
    };

    const setPrimaryImage = (imageId) => {
        setFormData((prev) => ({
            ...prev,
            images: prev.images.map((img) => ({ ...img, isPrimary: img.id === imageId })),
        }));
    };

    const addTag = () => {
        const val = newTag.trim();
        if (val && !formData.tags.includes(val)) {
            setFormData((prev) => ({ ...prev, tags: [...prev.tags, val] }));
            setNewTag("");
        }
    };

    const removeTag = (tagToRemove) => {
        setFormData((prev) => ({
            ...prev,
            tags: prev.tags.filter((t) => t !== tagToRemove),
        }));
    };

    const validateStep = (step) => {
        const n = {};
        if (step === 0) {
            if (!formData.title.trim()) n.title = "El título es requerido";
            if (!formData.description.trim()) n.description = "La descripción es requerida";
            // if (!formData.category) n.category = "Selecciona una categoría";
        } else if (step === 1) {
            if (formData.images.length === 0) n.images = "Agrega al menos una imagen";
        } else if (step === 2) {
            if (!formData.startPrice) n.startPrice = "El precio inicial es requerido";
            if (!formData.startDate) n.startDate = "La fecha de inicio es requerida";
            if (!formData.startTime) n.startTime = "La hora de inicio es requerida";
        }
        setErrors(n);
        return Object.keys(n).length === 0;
    };

    const nextStep = () => {
        if (validateStep(currentStep)) setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
    };
    const prevStep = () => setCurrentStep((p) => Math.max(p - 1, 0));

    const handleSubmit = () => {
        console.log(formData);
        axios.post(`${CONFIG.url}/product`, { ...formData, images: [] })
            .then((_) => {
                navigate('/admin');
            })
            .catch((err) => {
                console.error(err);
                alert("Error al crear la subasta");
            })
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
            {/* Header */}
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#fff", borderBottom: 1, borderColor: "divider" }}>
                <Toolbar sx={{ gap: 2 }}>
                    <IconButton onClick={() => navigate("/admin")}> <ArrowBackIcon /> </IconButton>
                    <Box>
                        <Typography variant="h6" fontWeight={800} sx={{
                            background: "linear-gradient(90deg, #5E35B1, #D81B60)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}>Crear Nueva Subasta</Typography>
                        <Typography variant="caption" color="text.secondary">
                            Paso {currentStep + 1} de {steps.length}: {steps[currentStep].title}
                        </Typography>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ py: 4 }}>
                {/* Stepper */}
                <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                    <Stepper activeStep={currentStep} alternativeLabel>
                        {steps.map((s) => (
                            <Step key={s.id}>
                                <StepLabel icon={s.icon}>{s.title}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Paper>

                {/* Step content */}
                <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                    {currentStep === 0 && (
                        <Stack spacing={2}>
                            <TextField
                                label="Título del producto *"
                                value={formData.title}
                                onChange={(e) => handleInputChange("title", e.target.value)}
                                error={!!errors.title}
                                helperText={errors.title}
                                fullWidth
                            />
                            <TextField
                                label="Descripción detallada *"
                                value={formData.description}
                                onChange={(e) => handleInputChange("description", e.target.value)}
                                error={!!errors.description}
                                helperText={errors.description}
                                fullWidth
                                multiline
                                rows={4}
                            />

                            {/* <Grid container spacing={2}>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        select
                                        label="Categoría *"
                                        value={formData.category}
                                        onChange={(e) => handleInputChange("category", e.target.value)}
                                        error={!!errors.category}
                                        helperText={errors.category}
                                        fullWidth
                                    >
                                        <MenuItem value="">Seleccionar categoría</MenuItem>
                                        {categories.map((c) => (
                                            <MenuItem key={c} value={c}>{c}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <TextField
                                        select
                                        label="Condición"
                                        value={formData.condition}
                                        onChange={(e) => handleInputChange("condition", e.target.value)}
                                        fullWidth
                                    >
                                        {conditions.map((c) => (
                                            <MenuItem key={c.value} value={c.value}>{c.label}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                            </Grid> */}

                            <Box>
                                <Typography variant="subtitle2" sx={{ mb: 1 }}>Tags (palabras clave)</Typography>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                    <TextField
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                                        placeholder="Agregar tag..."
                                        size="small"
                                    />
                                    <Button variant="contained" onClick={addTag} startIcon={<AddIcon />}>Agregar</Button>
                                </Stack>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {formData.tags.map((tag) => (
                                        <Chip key={tag} label={tag} onDelete={() => removeTag(tag)} />
                                    ))}
                                </Stack>
                            </Box>
                        </Stack>
                    )}

                    {currentStep === 1 && (
                        <Stack spacing={2}>
                            <Typography variant="subtitle2">Imágenes del producto * (máximo 8)</Typography>

                            <Box
                                onDrop={handleDrop}
                                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                                onDragLeave={() => setDragOver(false)}
                                sx={{
                                    border: '2px dashed',
                                    borderColor: dragOver ? 'primary.main' : (errors.images ? 'error.light' : 'divider'),
                                    bgcolor: dragOver ? 'primary.50' : 'background.paper',
                                    p: 4,
                                    borderRadius: 2,
                                    textAlign: 'center',
                                }}
                            >
                                <UploadIcon />
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    Arrastra las imágenes aquí o
                                    <label style={{ color: '#7C4DFF', cursor: 'pointer', marginLeft: 4 }}>
                                        haz clic para seleccionar
                                        <input type="file" multiple accept="image/*" hidden onChange={(e) => handleImageUpload(e.target.files)} />
                                    </label>
                                </Typography>
                                <Typography variant="caption" color="text.secondary">PNG, JPG, WEBP hasta 5MB cada una</Typography>
                            </Box>
                            {errors.images && <Typography color="error" variant="caption">{errors.images}</Typography>}

                            {formData.images.length > 0 && (
                                <Box>
                                    <Typography variant="subtitle2" sx={{ mb: 1 }}>Imágenes subidas ({formData.images.length}/8)</Typography>
                                    <ImageList cols={4} gap={8}>
                                        {formData.images.map((image) => (
                                            <ImageListItem key={image.id} sx={{ position: 'relative' }}>
                                                <img src={image.url} alt="preview" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} />
                                                {image.isPrimary && (
                                                    <Chip size="small" color="success" label="Principal" sx={{ position: 'absolute', top: 8, left: 8 }} />
                                                )}
                                                <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 8, right: 8 }}>
                                                    <IconButton size="small" onClick={() => removeImage(image.id)}><CloseIcon fontSize="small" /></IconButton>
                                                </Stack>
                                                {!image.isPrimary && (
                                                    <Button size="small" variant="contained" onClick={() => setPrimaryImage(image.id)} sx={{ position: 'absolute', bottom: 8, left: 8 }}>
                                                        Hacer principal
                                                    </Button>
                                                )}
                                            </ImageListItem>
                                        ))}
                                    </ImageList>
                                </Box>
                            )}
                        </Stack>
                    )}

                    {currentStep === 2 && (
                        <Stack spacing={2}>
                            <Grid container spacing={2}>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        type="number"
                                        label="Precio inicial * (S/.)"
                                        value={formData.startPrice}
                                        onChange={(e) => handleInputChange('startPrice', e.target.value)}
                                        error={!!errors.startPrice}
                                        helperText={errors.startPrice}
                                        InputProps={{ startAdornment: <InputAdornment position="start">S/.</InputAdornment> }}
                                        fullWidth
                                    />
                                </Grid>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        type="number"
                                        label="Precio de reserva (S/.)"
                                        value={formData.reservePrice}
                                        onChange={(e) => handleInputChange('reservePrice', e.target.value)}
                                        InputProps={{ startAdornment: <InputAdornment position="start">S/.</InputAdornment> }}
                                        helperText="Precio mínimo para vender (opcional)"
                                        fullWidth
                                    />
                                </Grid>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        type="number"
                                        label="Compra inmediata (S/.)"
                                        value={formData.buyNowPrice}
                                        onChange={(e) => handleInputChange('buyNowPrice', e.target.value)}
                                        InputProps={{ startAdornment: <InputAdornment position="start">S/.</InputAdornment> }}
                                        helperText="Precio para compra inmediata (opcional)"
                                        fullWidth
                                    />
                                </Grid>
                            </Grid>

                            <Grid container spacing={2}>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        type="date"
                                        label="Fecha de inicio *"
                                        value={formData.startDate}
                                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                                        error={!!errors.startDate}
                                        helperText={errors.startDate}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                    />
                                </Grid>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        type="time"
                                        label="Hora de inicio *"
                                        value={formData.startTime}
                                        onChange={(e) => handleInputChange('startTime', e.target.value)}
                                        error={!!errors.startTime}
                                        helperText={errors.startTime}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                    />
                                </Grid>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        select
                                        label="Duración (días)"
                                        value={formData.duration}
                                        onChange={(e) => handleInputChange('duration', e.target.value)}
                                        fullWidth
                                    >
                                        {['1', '3', '5', '7', '10', '14'].map((d) => (
                                            <MenuItem key={d} value={d}>{d} día{d !== '1' ? 's' : ''}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                            </Grid>
                        </Stack>
                    )}

                    {currentStep === 3 && (
                        <Stack spacing={2}>
                            <TextField
                                label="Información de envío"
                                value={formData.shippingInfo}
                                onChange={(e) => handleInputChange('shippingInfo', e.target.value)}
                                fullWidth
                                multiline
                                rows={3}
                                placeholder="Detalles sobre envío, costos, tiempo de entrega..."
                            />
                            <TextField
                                label="Política de devoluciones"
                                value={formData.returnPolicy}
                                onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
                                fullWidth
                                multiline
                                rows={3}
                                placeholder="Condiciones para devoluciones y garantías..."
                            />

                            <FormControlLabel
                                control={<Checkbox checked={formData.autoExtend} onChange={(e) => handleInputChange('autoExtend', e.target.checked)} />}
                                label="Extender automáticamente si hay ofertas en los últimos 5 minutos"
                            />
                            <FormControlLabel
                                control={<Checkbox checked={formData.featured} onChange={(e) => handleInputChange('featured', e.target.checked)} />}
                                label="Destacar esta subasta (+S/. 20)"
                            />
                        </Stack>
                    )}

                    {currentStep === 4 && (
                        <Stack spacing={3}>
                            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'grey.50' }}>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom>Resumen de la subasta</Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle2" gutterBottom>Información del producto</Typography>
                                        <Stack spacing={0.5}>
                                            <Typography variant="body2"><strong>Título:</strong> {formData.title || '—'}</Typography>
                                            <Typography variant="body2"><strong>Categoría:</strong> {formData.category || '—'}</Typography>
                                            <Typography variant="body2"><strong>Condición:</strong> {conditions.find(c => c.value === formData.condition)?.label}</Typography>
                                            <Typography variant="body2"><strong>Imágenes:</strong> {formData.images.length} subidas</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle2" gutterBottom>Configuración de precios</Typography>
                                        <Stack spacing={0.5}>
                                            <Typography variant="body2"><strong>Precio inicial:</strong> {formData.startPrice ? `S/. ${formData.startPrice}` : '—'}</Typography>
                                            <Typography variant="body2"><strong>Precio de reserva:</strong> {formData.reservePrice ? `S/. ${formData.reservePrice}` : 'No definido'}</Typography>
                                            <Typography variant="body2"><strong>Compra inmediata:</strong> {formData.buyNowPrice ? `S/. ${formData.buyNowPrice}` : 'No disponible'}</Typography>
                                            <Typography variant="body2"><strong>Duración:</strong> {formData.duration} días</Typography>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Paper>

                            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'warning.50' }}>
                                <Stack direction="row" spacing={2}>
                                    <InfoIcon color="warning" />
                                    <Box>
                                        <Typography variant="subtitle2">Antes de publicar</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Revisa toda la información cuidadosamente. Una vez publicada, algunos datos no podrán modificarse.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Paper>
                        </Stack>
                    )}
                </Paper>

                {/* Navigation buttons */}
                <Stack direction="row" justifyContent="space-between">
                    <Button onClick={prevStep} disabled={currentStep === 0} variant="outlined">
                        Anterior
                    </Button>

                    {currentStep === steps.length - 1 ? (
                        <Button onClick={handleSubmit} variant="contained" startIcon={<SaveIcon />} sx={{
                            background: 'linear-gradient(90deg, #7C4DFF, #E040FB)',
                            fontWeight: 700
                        }}>
                            Publicar Subasta
                        </Button>
                    ) : (
                        <Button onClick={nextStep} variant="contained" sx={{
                            background: 'linear-gradient(90deg, #7C4DFF, #E040FB)',
                            fontWeight: 700
                        }}>
                            Siguiente
                        </Button>
                    )}
                </Stack>
            </Container>
        </Box>
    );
}
