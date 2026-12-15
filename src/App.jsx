import React, { useState, useEffect, useMemo } from 'react';
import {
  Scissors, Calendar, Clock, User, Phone, Plus, Trash2, Edit3, Check, X,
  DollarSign, Package, TrendingUp, TrendingDown, AlertTriangle, Lock, Unlock,
  Download, Search, CheckCircle2, Sparkles, Receipt, BarChart3, ArrowRight,
  Palette, Image as ImageIcon, Upload, RotateCcw, Share2, ExternalLink
} from 'lucide-react';
```[cite: 10]

// --- CONFIGURACIÓN VISUAL POR DEFECTO ---
const DEFAULT_THEME = {
  businessName: 'SM Peluquería',
  tagline: 'Estilo, precisión y cuidado capilar',
  instagramHandle: '@smpeluqueria',
  whatsappNumber: '5491100000000',
  logoUrl: '',
  primaryColor: '#18181b',     // Carbón oscuro (header, botones principales)
  accentColor: '#d97706',      // Ámbar / Dorado (detalles, activos)
  backgroundColor: '#fafaf9',  // Marfil cálido (fondo general)
  cardColor: '#ffffff',        // Blanco puro (tarjetas)
  textColor: '#18181b',        // Texto principal
};

// --- DATOS INICIALES PRECARGADOS ---
const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    name: 'Corte Clásico & Styling',
    category: 'Cabello',
    duration: 45,
    price: 15000,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80',
    description: 'Asesoramiento, lavado relajante, corte a tijera/máquina y peinado con productos de acabado.',
    recipe: [
      { supplyId: 'sup-1', qty: 15 },
      { supplyId: 'sup-4', qty: 10 },
    ],
  },
  {
    id: 'srv-2',
    name: 'Corte + Perfilado de Barba',
    category: 'Barbería',
    duration: 60,
    price: 22000,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
    description: 'Servicio completo con toalla caliente, aceites esenciales y definición con navaja.',
    recipe: [
      { supplyId: 'sup-1', qty: 15 },
      { supplyId: 'sup-4', qty: 10 },
      { supplyId: 'sup-5', qty: 1 },
    ],
  },
  {
    id: 'srv-3',
    name: 'Coloración Global / Raíces',
    category: 'Color',
    duration: 90,
    price: 42000,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
    description: 'Aplicación de tintura premium con protección capilar, lavado técnico y brushing.',
    recipe: [
      { supplyId: 'sup-2', qty: 60 },
      { supplyId: 'sup-3', qty: 90 },
      { supplyId: 'sup-1', qty: 25 },
    ],
  },
  {
    id: 'srv-4',
    name: 'Nutrición Profunda & Brushing',
    category: 'Tratamientos',
    duration: 60,
    price: 28000,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    description: 'Recuperación de fibra capilar con máscara hidratante y sellado térmico.',
    recipe: [
      { supplyId: 'sup-1', qty: 20 },
      { supplyId: 'sup-6', qty: 35 },
    ],
  },
];

const INITIAL_SUPPLIES = [
  {
    id: 'sup-1',
    name: 'Shampoo Neutro Profesional',
    unit: 'ml',
    stock: 2500,
    minStock: 500,
    unitCost: 12,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sup-2',
    name: 'Tintura en Crema (Tonos Base)',
    unit: 'g',
    stock: 480,
    minStock: 180,
    unitCost: 95,
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sup-3',
    name: 'Oxidante en Crema 20 Vol',
    unit: 'ml',
    stock: 1200,
    minStock: 300,
    unitCost: 18,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sup-4',
    name: 'Cera / Pomada Mate Styling',
    unit: 'g',
    stock: 300,
    minStock: 80,
    unitCost: 45,
    image: 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sup-5',
    name: 'Hojas de Afeitar Descartables',
    unit: 'unid',
    stock: 45,
    minStock: 15,
    unitCost: 350,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sup-6',
    name: 'Máscara Capilar Keratina',
    unit: 'g',
    stock: 850,
    minStock: 200,
    unitCost: 38,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80',
  },
];

const todayStr = new Date().toISOString().split('T')[0];

const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-101',
    clientName: 'Martín Gómez',
    clientPhone: '1154329876',
    date: todayStr,
    time: '10:00',
    serviceIds: ['srv-2'],
    totalPrice: 22000,
    totalDuration: 60,
    status: 'completed',
    supplyCost: 1330,
    notes: 'Degradé medio, barba prolija',
  },
  {
    id: 'apt-102',
    clientName: 'Lucía Fernández',
    clientPhone: '1167891234',
    date: todayStr,
    time: '11:30',
    serviceIds: ['srv-4'],
    totalPrice: 28000,
    totalDuration: 60,
    status: 'confirmed',
    supplyCost: 1570,
    notes: '',
  },
];

const INITIAL_EXPENSES = [
  {
    id: 'exp-1',
    date: todayStr,
    category: 'Servicios / Local',
    description: 'Pago proporcional electricidad y agua',
    amount: 12000,
  },
];

// --- UTILIDADES ---
const formatCurrency = (num) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num || 0);

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'
];

const timeToMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

// Convierte archivo de imagen subido a Base64 optimizado para localStorage
const handleImageUpload = (file, callback) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 600;
      const scale = Math.min(1, MAX_WIDTH / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
};

export default function App() {
  // --- ESTADOS PERSISTENTES ---
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sm_theme_v1');
    return saved ? JSON.parse(saved) : DEFAULT_THEME;
  });

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('sm_services_v1');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [supplies, setSupplies] = useState(() => {
    const saved = localStorage.getItem('sm_supplies_v1');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIES;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('sm_appointments_v1');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('sm_expenses_v1');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  useEffect(() => localStorage.setItem('sm_theme_v1', JSON.stringify(theme)), [theme]);
  useEffect(() => localStorage.setItem('sm_services_v1', JSON.stringify(services)), [services]);
  useEffect(() => localStorage.setItem('sm_supplies_v1', JSON.stringify(supplies)), [supplies]);
  useEffect(() => localStorage.setItem('sm_appointments_v1', JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem('sm_expenses_v1', JSON.stringify(expenses)), [expenses]);
// --- HORARIOS Y DÍAS DE TRABAJO EDITABLES ---
  const DEFAULT_SCHEDULE = {
    1: { enabled: true, open: '09:00', close: '19:00', interval: 30 }, // Lun
    2: { enabled: true, open: '09:00', close: '19:00', interval: 30 }, // Mar
    3: { enabled: true, open: '09:00', close: '19:00', interval: 30 }, // Mié
    4: { enabled: true, open: '09:00', close: '19:00', interval: 30 }, // Jue
    5: { enabled: true, open: '09:00', close: '19:00', interval: 30 }, // Vie
    6: { enabled: true, open: '09:00', close: '15:00', interval: 30 }, // Sáb
    0: { enabled: false, open: '09:00', close: '13:00', interval: 30 }, // Dom
  };

  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('sm_schedule_v1');
    return saved ? JSON.parse(saved) : DEFAULT_SCHEDULE;
  });

  useEffect(() => {
    localStorage.setItem('sm_schedule_v1', JSON.stringify(schedule));
  }, [schedule]);
  // --- NAVEGACIÓN ---
  const [viewMode, setViewMode] = useState('client'); // 'client' | 'admin'
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [adminTab, setAdminTab] = useState('agenda'); // 'agenda' | 'services' | 'supplies' | 'finances' | 'customize'
  const [copiedLink, setCopiedLink] = useState(false);
  const [agendaView, setAgendaView] = useState('week'); // 'week' | 'month'
  const [agendaCursorDate, setAgendaCursorDate] = useState(todayStr);
  const [selectedAgendaDate, setSelectedAgendaDate] = useState(todayStr);
  const [showAllAgendaDates, setShowAllAgendaDates] = useState(false);
  const [showManualAptModal, setShowManualAptModal] = useState(false);
  const [manualApt, setManualApt] = useState({
    clientName: '',
    clientPhone: '',
    date: todayStr,
    time: '10:00',
    serviceId: '',
    notes: '',
  });
const [agendaView, setAgendaView] = useState('week');
  const [agendaCursorDate, setAgendaCursorDate] = useState(todayStr);
  const [selectedAgendaDate, setSelectedAgendaDate] = useState(todayStr);
  const [showAllAgendaDates, setShowAllAgendaDates] = useState(false);
  const [showManualAptModal, setShowManualAptModal] = useState(false);
  const [manualApt, setManualApt] = useState({
    clientName: '',
    clientPhone: '',
    date: todayStr,
    time: '10:00',
    serviceId: '',
    notes: '',
  });
  // --- ESTADOS VISTA CLIENTE ---
  const [clientTab, setClientTab] = useState('book'); // 'book' | 'my-bookings'
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState(null);
  const [lookupPhone, setLookupPhone] = useState('');

  // --- MODALES ADMIN ---
  const [editingService, setEditingService] = useState(null);
  const [editingSupply, setEditingSupply] = useState(null);
  const [closingAppointment, setClosingAppointment] = useState(null);
  const [closingActualSupplies, setClosingActualSupplies] = useState([]);
  const [closingFinalPrice, setClosingFinalPrice] = useState(0);
  const [restockModal, setRestockModal] = useState(null);
  const [restockQty, setRestockQty] = useState(0);
  const [restockTotalCost, setRestockTotalCost] = useState(0);
  const [restockAddExpense, setRestockAddExpense] = useState(true);
  const [newExpense, setNewExpense] = useState({
    date: todayStr,
    category: 'Insumos y Productos',
    description: '',
    amount: '',
  });
  const [financeFilter, setFinanceFilter] = useState('all');

  // --- CÁLCULOS DE RESERVA ---
  const selectedServicesList = useMemo(
    () => services.filter((s) => selectedServiceIds.includes(s.id)),
    [services, selectedServiceIds]
  );

  const bookingTotalDuration = useMemo(
    () => selectedServicesList.reduce((acc, s) => acc + Number(s.duration), 0),
    [selectedServicesList]
  );

  const bookingTotalPrice = useMemo(
    () => selectedServicesList.reduce((acc, s) => acc + Number(s.price), 0),
    [selectedServicesList]
  );

  const isSlotAvailable = (dateStr, slotTime, durationMinutes) => {
    const startNew = timeToMinutes(slotTime);
    const endNew = startNew + (durationMinutes || 30);

    return !appointments.some((apt) => {
      if (apt.date !== dateStr || apt.status === 'cancelled') return false;
      const startExisting = timeToMinutes(apt.time);
      const endExisting = startExisting + Number(apt.totalDuration);
      return startNew < endExisting && endNew > startExisting;
    });
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !selectedTime || selectedServiceIds.length === 0) return;

    const newApt = {
      id: apt-${Date.now()},
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      date: selectedDate,
      time: selectedTime,
      serviceIds: [...selectedServiceIds],
      totalPrice: bookingTotalPrice,
      totalDuration: bookingTotalDuration,
      status: 'confirmed',
      supplyCost: 0,
      notes: clientNotes.trim(),
    };

    setAppointments((prev) => [...prev, newApt]);
    setLastConfirmedBooking(newApt);
    setBookingStep(4);
  };

  const content = [
      '====================================',
      ${theme.businessName.toUpperCase()} - COMPROBANTE DE TURNO,
      '====================================',
      Código de Reserva : #${apt.id.slice(-6)},
      Cliente           : ${apt.clientName},
      Teléfono          : ${apt.clientPhone},
      Fecha             : ${apt.date},
      Horario           : ${apt.time} hs,
      Servicios         : ${srvNames},
      Duración estimada : ${apt.totalDuration} min,
      Total estimado    : ${formatCurrency(apt.totalPrice)},
      Instagram         : ${theme.instagramHandle},
      '====================================',
      ¡Te esperamos en ${theme.businessName}!,
    ].join('\n');
      '====================================',
      `${theme.businessName.toUpperCase()} - COMPROBANTE DE TURNO`,
      '====================================',
      `Código de Reserva : #${apt.id.slice(-6)}`,
      `Cliente           : ${apt.clientName}`,
      `Teléfono          : ${apt.clientPhone}`,
      `Fecha             : ${apt.date}`,
      `Horario           : ${apt.time} hs`,
      `Servicios         : ${srvNames}`,
      `Duración estimada : ${apt.totalDuration} min`,
      `Total estimado    : ${formatCurrency(apt.totalPrice)}`,
      `Instagram         : ${theme.instagramHandle}`,
      '====================================',
      `¡Te esperamos en ${theme.businessName}!`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Turno_${theme.businessName.replace(/\s+/g, '_')}_${apt.date}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // --- FUNCIONES ADMIN ---
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === '0903') {
      setIsAdminAuthenticated(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const openCloseAppointmentModal = (apt) => {
    const aggregated = {};
    apt.serviceIds.forEach((sId) => {
      const srv = services.find((s) => s.id === sId);
      if (srv && srv.recipe) {
        srv.recipe.forEach((item) => {
          aggregated[item.supplyId] = (aggregated[item.supplyId] || 0) + Number(item.qty);
        });
      }
    });

    const list = Object.entries(aggregated).map(([supplyId, qty]) => ({
      supplyId,
      qty,
    }));

    setClosingActualSupplies(list);
    setClosingFinalPrice(apt.totalPrice);
    setClosingAppointment(apt);
  };

  const confirmCloseAppointment = () => {
    if (!closingAppointment) return;

    let totalSupplyCost = 0;
    const updatedSupplies = supplies.map((sup) => {
      const usedItem = closingActualSupplies.find((u) => u.supplyId === sup.id);
      if (usedItem && usedItem.qty > 0) {
        totalSupplyCost += usedItem.qty * sup.unitCost;
        return { ...sup, stock: Math.max(0, sup.stock - usedItem.qty) };
      }
      return sup;
    });

    setSupplies(updatedSupplies);
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === closingAppointment.id
          ? {
              ...a,
              status: 'completed',
              totalPrice: Number(closingFinalPrice),
              supplyCost: Math.round(totalSupplyCost),
            }
          : a
      )
    );
    setClosingAppointment(null);
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!editingService.name.trim()) return;
    if (editingService.id) {
      setServices((prev) => prev.map((s) => (s.id === editingService.id ? editingService : s)));
    } else {
      setServices((prev) => [...prev, { ...editingService, id: `srv-${Date.now()}` }]);
    }
    setEditingService(null);
  };

  const handleSaveSupply = (e) => {
    e.preventDefault();
    if (!editingSupply.name.trim()) return;
    if (editingSupply.id) {
      setSupplies((prev) => prev.map((s) => (s.id === editingSupply.id ? editingSupply : s)));
    } else {
      setSupplies((prev) => [...prev, { ...editingSupply, id: `sup-${Date.now()}` }]);
    }
    setEditingSupply(null);
  };

  const handleRestockSubmit = (e) => {
    e.preventDefault();
    if (!restockModal || restockQty <= 0) return;

    const newUnitCost =
      restockTotalCost > 0 ? Math.round((restockTotalCost / restockQty) * 100) / 100 : restockModal.unitCost;

    setSupplies((prev) =>
      prev.map((s) =>
        s.id === restockModal.id
          ? { ...s, stock: Number(s.stock) + Number(restockQty), unitCost: newUnitCost }
          : s
      )
    );

    if (restockAddExpense && restockTotalCost > 0) {
      setExpenses((prev) => [
        {
          id: `exp-${Date.now()}`,
          date: todayStr,
          category: 'Reposición de Stock',
          description: `Compra de ${restockQty} ${restockModal.unit} de ${restockModal.name}`,
          amount: Number(restockTotalCost),
        },
        ...prev,
      ]);
    }
    setRestockModal(null);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExpense.description.trim() || !newExpense.amount) return;
    setExpenses((prev) => [
      {
        id: `exp-${Date.now()}`,
        date: newExpense.date,
        category: newExpense.category,
        description: newExpense.description.trim(),
        amount: Number(newExpense.amount),
      },
      ...prev,
    ]);
    setNewExpense({ date: todayStr, category: 'Insumos y Productos', description: '', amount: '' });
  };

  // --- MÉTRICAS FINANCIERAS ---
  const financialMetrics = useMemo(() => {
    const now = new Date();
    const filterByPeriod = (dateStr) => {
      if (financeFilter === 'all') return true;
      if (financeFilter === 'today') return dateStr === todayStr;
      const d = new Date(dateStr + 'T00:00:00');
      const diffDays = (now - d) / (1000 * 60 * 60 * 24);
      if (financeFilter === 'week') return diffDays <= 7;
      if (financeFilter === 'month') return diffDays <= 30;
      return true;
    };

    const completedApts = appointments.filter(
      (a) => a.status === 'completed' && filterByPeriod(a.date)
    );
    const filteredExpenses = expenses.filter((e) => filterByPeriod(e.date));

    const grossRevenue = completedApts.reduce((sum, a) => sum + Number(a.totalPrice), 0);
    const suppliesConsumedCost = completedApts.reduce((sum, a) => sum + Number(a.supplyCost || 0), 0);
    const operationalExpenses = filteredExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const netProfit = grossRevenue - suppliesConsumedCost - operationalExpenses;
    const margin = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0;

    return {
      grossRevenue,
      suppliesConsumedCost,
      operationalExpenses,
      netProfit,
      margin,
      completedCount: completedApts.length,
    };
  }, [appointments, expenses, financeFilter]);

  const lowStockSupplies = useMemo(
    () => supplies.filter((s) => Number(s.stock) <= Number(s.minStock)),
    [supplies]
  );

  // --- RENDER ---
  return (
    <div
      className="min-h-screen transition-colors duration-300 font-sans"
      style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}
    >
      {/* BARRA SUPERIOR PERSONALIZABLE */}
      <header
        className="text-white sticky top-0 z-30 shadow-md transition-colors duration-300"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {theme.logoUrl ? (
              <img
                src={theme.logoUrl}
                alt={theme.businessName}
                className="w-11 h-11 rounded-xl object-cover border border-white/20 bg-white"
              />
            ) : (
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-inner"
                style={{ backgroundColor: theme.accentColor }}
              >
                <Scissors className="w-5 h-5 text-white" />
              </div>
            )}
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">{theme.businessName}</h1>
              <p className="text-xs opacity-75 mt-1">{theme.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Botón Compartir Link (Ideal para Bio de Instagram) */}
            <button
              onClick={copyShareLink}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 transition"
              title="Copiar enlace para pegar en Instagram o WhatsApp"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              {copiedLink ? '¡Enlace copiado!' : 'Link para Bio IG'}
            </button>

            <div className="flex items-center bg-black/25 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setViewMode('client')}
                className="px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={
                  viewMode === 'client'
                    ? { backgroundColor: theme.accentColor, color: '#ffffff' }
                    : { color: 'rgba(255,255,255,0.75)' }
                }
              >
                Reservar Turno
              </button>
              <button
                onClick={() => setViewMode('admin')}
                className="px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5"
                style={
                  viewMode === 'admin'
                    ? { backgroundColor: '#ffffff', color: theme.primaryColor }
                    : { color: 'rgba(255,255,255,0.75)' }
                }
              >
                {isAdminAuthenticated ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                Administración
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          VISTA 1: CLIENTE (RESERVAS CON FOTOS Y REDES SOCIALES)
         ===================================================================== */}
      {viewMode === 'client' && (
        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Sub-navegación Cliente + Acceso rápido a Instagram */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setClientTab('book');
                  if (bookingStep === 4) setBookingStep(1);
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition border"
                style={
                  clientTab === 'book'
                    ? { backgroundColor: theme.primaryColor, color: '#ffffff', borderColor: theme.primaryColor }
                    : { backgroundColor: theme.cardColor, color: theme.textColor, borderColor: '#e4e4e7' }
                }
              >
                Nueva Reserva
              </button>
              <button
                onClick={() => setClientTab('my-bookings')}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition border"
                style={
                  clientTab === 'my-bookings'
                    ? { backgroundColor: theme.primaryColor, color: '#ffffff', borderColor: theme.primaryColor }
                    : { backgroundColor: theme.cardColor, color: theme.textColor, borderColor: '#e4e4e7' }
                }
              >
                Mis Turnos
              </button>
            </div>

            {theme.instagramHandle && (
              <a
                href={`https://instagram.com/${theme.instagramHandle.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-zinc-200 hover:opacity-80 transition"
                style={{ backgroundColor: theme.cardColor }}
              >
                <Share2 className="w-4 h-4" style={{ color: theme.accentColor }} />
                <span>{theme.instagramHandle}</span>
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            )}
          </div>

          {clientTab === 'book' ? (
            <div
              className="rounded-2xl shadow-sm border border-zinc-200/80 overflow-hidden"
              style={{ backgroundColor: theme.cardColor }}
            >
              {/* Indicador de pasos */}
              <div className="bg-black/[0.03] px-6 py-4 border-b border-zinc-200/70 flex items-center justify-between text-xs sm:text-sm">
                {[
                  { step: 1, label: '1. Servicios' },
                  { step: 2, label: '2. Fecha y Hora' },
                  { step: 3, label: '3. Tus Datos' },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="flex items-center gap-2 font-semibold"
                    style={{ color: bookingStep >= s.step ? theme.accentColor : '#a1a1aa' }}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white"
                      style={{
                        backgroundColor: bookingStep >= s.step ? theme.accentColor : '#d4d4d8',
                      }}
                    >
                      {s.step}
                    </span>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* PASO 1: SELECCIÓN DE SERVICIOS CON IMÁGENES */}
              {bookingStep === 1 && (
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-1">¿Qué te gustaría realizarte hoy?</h2>
                  <p className="text-sm opacity-70 mb-6">Podés seleccionar uno o varios servicios.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.map((srv) => {
                      const isSelected = selectedServiceIds.includes(srv.id);
                      return (
                        <div
                          key={srv.id}
                          onClick={() =>
                            setSelectedServiceIds((prev) =>
                              prev.includes(srv.id) ? prev.filter((id) => id !== srv.id) : [...prev, srv.id]
                            )
                          }
                          className="cursor-pointer rounded-2xl border-2 overflow-hidden transition-all flex flex-col"
                          style={{
                            borderColor: isSelected ? theme.accentColor : '#e4e4e7',
                            backgroundColor: isSelected ? `${theme.accentColor}0D` : theme.cardColor,
                          }}
                        >
                          {srv.image && (
                            <div className="relative h-40 w-full bg-zinc-100 overflow-hidden">
                              <img
                                src={srv.image}
                                alt={srv.name}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                              />
                              <span
                                className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white shadow"
                                style={{ backgroundColor: theme.primaryColor }}
                              >
                                {srv.category}
                              </span>
                              <div
                                className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center border-2 shadow"
                                style={{
                                  backgroundColor: isSelected ? theme.accentColor : 'rgba(255,255,255,0.9)',
                                  borderColor: isSelected ? theme.accentColor : '#d4d4d8',
                                }}
                              >
                                {isSelected && <Check className="w-4 h-4 text-white" />}
                              </div>
                            </div>
                          )}

                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              {!srv.image && (
                                <span
                                  className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                                  style={{ backgroundColor: `${theme.accentColor}20`, color: theme.accentColor }}
                                >
                                  {srv.category}
                                </span>
                              )}
                              <h3 className="font-bold text-base mt-1">{srv.name}</h3>
                              <p className="text-xs opacity-70 mt-1 line-clamp-2">{srv.description}</p>
                            </div>
                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-200/70">
                              <span className="text-xs opacity-75 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" /> {srv.duration} min
                              </span>
                              <span className="font-bold text-base" style={{ color: theme.accentColor }}>
                                {formatCurrency(srv.price)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {selectedServiceIds.length > 0 && (
                    <div
                      className="mt-6 p-4 rounded-xl text-white flex flex-wrap items-center justify-between gap-4"
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      <div>
                        <p className="text-xs opacity-75">
                          {selectedServiceIds.length} servicio(s) • Duración total: {bookingTotalDuration} min
                        </p>
                        <p className="text-lg font-bold" style={{ color: theme.accentColor }}>
                          Total: {formatCurrency(bookingTotalPrice)}
                        </p>
                      </div>
                      <button
                        onClick={() => setBookingStep(2)}
                        className="text-white font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition hover:opacity-90"
                        style={{ backgroundColor: theme.accentColor }}
                      >
                        Elegir Horario <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* PASO 2: FECHA Y HORARIO */}
              {bookingStep === 2 && (
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-1">Seleccioná fecha y horario</h2>
                  <p className="text-sm opacity-70 mb-6">
                    Duración estimada de tu atención: <strong>{bookingTotalDuration} minutos</strong>.
                  </p>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold mb-2">Fecha del turno</label>
                    <input
                      type="date"
                      min={todayStr}
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedTime('');
                      }}
                      className="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-3">Horarios disponibles</label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const available = isSlotAvailable(selectedDate, slot, bookingTotalDuration);
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            disabled={!available}
                            onClick={() => setSelectedTime(slot)}
                            className="py-2.5 rounded-xl text-sm font-semibold border transition"
                            style={
                              !available
                                ? { backgroundColor: '#f4f4f5', color: '#a1a1aa', borderColor: '#e4e4e7', textDecoration: 'line-through' }
                                : active
                                ? { backgroundColor: theme.accentColor, color: '#ffffff', borderColor: theme.accentColor }
                                : { backgroundColor: theme.cardColor, borderColor: '#d4d4d8' }
                            }
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-4 border-t border-zinc-200">
                    <button
                      onClick={() => setBookingStep(1)}
                      className="px-4 py-2 text-sm font-medium opacity-75 hover:opacity-100"
                    >
                      ← Volver
                    </button>
                    <button
                      disabled={!selectedTime}
                      onClick={() => setBookingStep(3)}
                      className="text-white font-semibold px-6 py-2.5 rounded-xl transition disabled:opacity-40"
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              {/* PASO 3: DATOS DEL CLIENTE */}
              {bookingStep === 3 && (
                <form onSubmit={handleConfirmBooking} className="p-6">
                  <h2 className="text-xl font-bold mb-1">Completá tus datos</h2>
                  <p className="text-sm opacity-70 mb-6">Para confirmar tu lugar en {theme.businessName}.</p>

                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Nombre y Apellido *</label>
                      <div className="relative">
                        <User className="w-4 h-4 opacity-40 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="Ej: Camila López"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1">Teléfono / WhatsApp *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 opacity-40 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          placeholder="Ej: 1123456789"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1">Observaciones (opcional)</label>
                      <textarea
                        rows="2"
                        placeholder="Ej: Tengo el cabello largo, busco un cambio de look..."
                        value={clientNotes}
                        onChange={(e) => setClientNotes(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-black/[0.03] border border-zinc-200/80 text-sm space-y-1">
                    <p>
                      <strong>Fecha y Hora:</strong> {selectedDate} a las {selectedTime} hs
                    </p>
                    <p>
                      <strong>Servicios:</strong> {selectedServicesList.map((s) => s.name).join(' + ')}
                    </p>
                    <p className="font-bold pt-1" style={{ color: theme.accentColor }}>
                      Total estimado: {formatCurrency(bookingTotalPrice)}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="px-4 py-2 text-sm font-medium opacity-75"
                    >
                      ← Volver
                    </button>
                    <button
                      type="submit"
                      className="text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-sm"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      Confirmar Reserva
                    </button>
                  </div>
                </form>
              )}

              {/* PASO 4: CONFIRMACIÓN */}
              {bookingStep === 4 && lastConfirmedBooking && (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl font-bold">¡Turno Reservado con Éxito!</h2>
                  <p className="opacity-70 text-sm mt-1">
                    Te esperamos el <strong>{lastConfirmedBooking.date}</strong> a las{' '}
                    <strong>{lastConfirmedBooking.time} hs</strong> en {theme.businessName}.
                  </p>

                  <div className="max-w-sm mx-auto mt-6 p-4 rounded-2xl bg-black/[0.03] border border-zinc-200 text-left text-sm space-y-1.5">
                    <p className="text-xs opacity-60 uppercase font-semibold">
                      Reserva #{lastConfirmedBooking.id.slice(-6)}
                    </p>
                    <p>
                      <strong>Cliente:</strong> {lastConfirmedBooking.clientName}
                    </p>
                    <p>
                      <strong>Total:</strong> {formatCurrency(lastConfirmedBooking.totalPrice)}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => downloadReceipt(lastConfirmedBooking)}
                      className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold flex items-center gap-2"
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      <Download className="w-4 h-4" /> Descargar Comprobante
                    </button>
                    <button
                      onClick={() => {
                        setSelectedServiceIds([]);
                        setSelectedTime('');
                        setClientNotes('');
                        setBookingStep(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-zinc-300 text-sm font-semibold"
                    >
                      Hacer otra reserva
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* MIS TURNOS */
            <div
              className="rounded-2xl shadow-sm border border-zinc-200 p-6"
              style={{ backgroundColor: theme.cardColor }}
            >
              <h2 className="text-xl font-bold mb-1">Consultar o Cancelar Mis Turnos</h2>
              <p className="text-sm opacity-70 mb-5">Ingresá el número de teléfono con el que realizaste la reserva.</p>

              <div className="flex gap-2 max-w-md mb-6">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 opacity-40 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    placeholder="Ej: 1167891234"
                    value={lookupPhone}
                    onChange={(e) => setLookupPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {lookupPhone.trim().length >= 4 && (
                <div className="space-y-3">
                  {appointments
                    .filter((a) => a.clientPhone.includes(lookupPhone.trim()))
                    .map((apt) => (
                      <div
                        key={apt.id}
                        className="p-4 rounded-xl border border-zinc-200 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold">
                              {apt.date} • {apt.time} hs
                            </span>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                                apt.status === 'confirmed'
                                  ? 'bg-amber-100 text-amber-800'
                                  : apt.status === 'completed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {apt.status === 'confirmed'
                                ? 'Confirmado'
                                : apt.status === 'completed'
                                ? 'Realizado'
                                : 'Cancelado'}
                            </span>
                          </div>
                          <p className="text-sm opacity-75 mt-1">
                            {apt.serviceIds
                              .map((id) => services.find((s) => s.id === id)?.name)
                              .filter(Boolean)
                              .join(' + ')}{' '}
                            — <strong>{formatCurrency(apt.totalPrice)}</strong>
                          </p>
                        </div>

                        {apt.status === 'confirmed' && (
                          <button
                            onClick={() =>
                              setAppointments((prev) =>
                                prev.map((a) => (a.id === apt.id ? { ...a, status: 'cancelled' } : a))
                              )
                            }
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-100 transition"
                          >
                            Cancelar Turno
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          VISTA 2: PANEL DE DUEÑO / ADMINISTRACIÓN
         ===================================================================== */}
      {viewMode === 'admin' && !isAdminAuthenticated && (
        <div className="max-w-sm mx-auto px-4 py-16">
          <div
            className="p-6 rounded-2xl shadow-sm border border-zinc-200 text-center"
            style={{ backgroundColor: theme.cardColor }}
          >
            <div
              className="w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: theme.primaryColor }}
            >
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold">Panel de Administración</h2>
            <p className="text-xs opacity-70 mt-1 mb-5">Ingresá tu PIN de acceso </p>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <input
                type="password"
                maxLength={4}
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full text-center tracking-[0.5em] text-xl font-bold py-2.5 rounded-xl border border-zinc-300 bg-transparent focus:outline-none"
              />
              {pinError && <p className="text-xs text-red-600">PIN incorrecto.</p>}
              <button
                type="submit"
                className="w-full text-white font-semibold py-2.5 rounded-xl transition"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Ingresar
              </button>
            </form>
          </div>
        </div>
      )}

      {viewMode === 'admin' && isAdminAuthenticated && (
        <main className="max-w-6xl mx-auto px-4 py-6">
          {/* Alerta Stock Bajo */}
          {lowStockSupplies.length > 0 && (
            <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-amber-900 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>
                  <strong>Stock bajo:</strong> {lowStockSupplies.map((s) => s.name).join(', ')}.
                </span>
              </div>
              <button
                onClick={() => setAdminTab('supplies')}
                className="text-xs font-bold underline text-amber-800"
              >
                Revisar insumos →
              </button>
            </div>
          )}

          {/* Pestañas Admin */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-zinc-200 pb-4">
            {[
              { id: 'agenda', label: 'Agenda y Turnos', icon: Calendar },
              { id: 'services', label: 'Servicios e Imágenes', icon: Scissors },
              { id: 'supplies', label: 'Insumos y Stock', icon: Package },
              { id: 'finances', label: 'Gastos y Ganancias', icon: BarChart3 },
              { id: 'customize', label: 'Personalización y Redes', icon: Palette },
          { id: 'schedule', label: 'Horarios', icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition border"
                  style={
                    active
                      ? { backgroundColor: theme.primaryColor, color: '#ffffff', borderColor: theme.primaryColor }
                      : { backgroundColor: theme.cardColor, color: theme.textColor, borderColor: '#e4e4e7' }
                  }
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ---------------------------------------------------------------
              TAB 1: AGENDA Y TURNOS
             --------------------------------------------------------------- */}
          {adminTab === 'agenda' && (() => {
          const parseLocalDate = (str) => {
            const [y, m, d] = (str || todayStr).split('-').map(Number);
            return new Date(y, (m || 1) - 1, d || 1);
          };
          const toIsoDate = (dt) => {
            const y = dt.getFullYear();
            const m = String(dt.getMonth() + 1).padStart(2, '0');
            const d = String(dt.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
          };

          const cursorDt = parseLocalDate(agendaCursorDate);
          const dayOfWeek = cursorDt.getDay();
          const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
          const mondayDt = new Date(
            cursorDt.getFullYear(),
            cursorDt.getMonth(),
            cursorDt.getDate() + diffToMonday
          );

          const calendarDays =
            agendaView === 'week'
              ? Array.from({ length: 7 }, (_, idx) => {
                  const dt = new Date(
                    mondayDt.getFullYear(),
                    mondayDt.getMonth(),
                    mondayDt.getDate() + idx
                  );
                  return { dateStr: toIsoDate(dt), dt, inCurrentMonth: true };
                })
              : (() => {
                  const year = cursorDt.getFullYear();
                  const month = cursorDt.getMonth();
                  const firstDay = new Date(year, month, 1);
                  const lastDay = new Date(year, month + 1, 0);
                  const startOffset = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
                  const gridStart = new Date(year, month, 1 - startOffset);
                  const totalCells = Math.ceil((startOffset + lastDay.getDate()) / 7) * 7;
                  return Array.from({ length: totalCells }, (_, idx) => {
                    const dt = new Date(
                      gridStart.getFullYear(),
                      gridStart.getMonth(),
                      gridStart.getDate() + idx
                    );
                    return { dateStr: toIsoDate(dt), dt, inCurrentMonth: dt.getMonth() === month };
                  });
                })();

          const movePeriod = (direction) => {
            const dt = parseLocalDate(agendaCursorDate);
            if (agendaView === 'week') {
              dt.setDate(dt.getDate() + direction * 7);
            } else {
              dt.setMonth(dt.getMonth() + direction);
            }
            const nextStr = toIsoDate(dt);
            setAgendaCursorDate(nextStr);
            setSelectedAgendaDate(nextStr);
            setShowAllAgendaDates(false);
          };

          const periodLabel =
            agendaView === 'week'
              ? `Semana del ${calendarDays[0].dt.toLocaleDateString('es-AR', {
                  day: '2-digit',
                  month: 'short',
                })} al ${calendarDays[6].dt.toLocaleDateString('es-AR', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}`
              : cursorDt.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });

          const openNewManualModal = (prefillDate = selectedAgendaDate || todayStr) => {
            const defaultSrv = services[0];
            setManualApt({
              clientName: '',
              clientPhone: '',
              date: prefillDate,
              time: '10:00',
              serviceId: defaultSrv ? defaultSrv.id : '',
              notes: 'Agendado por WhatsApp',
            });
            setShowManualAptModal(true);
          };

          const handleCreateManualAppointment = (e) => {
            e.preventDefault();
            if (!manualApt.clientName.trim() || !manualApt.date || !manualApt.time) return;
            const srv = services.find((s) => s.id === manualApt.serviceId) || services[0];
            const newApt = {
              id: `apt-${Date.now()}`,
              clientName: manualApt.clientName.trim(),
              clientPhone: manualApt.clientPhone.trim() || 'WhatsApp / Sin teléfono',
              date: manualApt.date,
              time: manualApt.time,
              serviceIds: srv ? [srv.id] : [],
              totalPrice: srv ? Number(srv.price || 0) : 0,
              totalDuration: srv ? Number(srv.duration || 30) : 30,
              status: 'confirmed',
              supplyCost: 0,
              notes: manualApt.notes.trim() || 'Turno manual',
            };
            setAppointments((prev) => [...prev, newApt]);
            setSelectedAgendaDate(manualApt.date);
            setAgendaCursorDate(manualApt.date);
            setShowAllAgendaDates(false);
            setShowManualAptModal(false);
          };

          const filteredAppointments = appointments
            .filter((apt) => (showAllAgendaDates ? true : apt.date === selectedAgendaDate))
            .slice()
            .sort((a, b) => (a.date + a.time < b.date + b.time ? -1 : 1));

          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Gestión de Turnos</h2>
                  <p className="text-xs opacity-70">
                    {showAllAgendaDates
                      ? 'Mostrando todos los turnos agendados'
                      : `Turnos del día ${selectedAgendaDate}`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAllAgendaDates((prev) => !prev)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50"
                  >
                    {showAllAgendaDates ? 'Filtrar por día' : 'Ver todos'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openNewManualModal(selectedAgendaDate || todayStr)}
                    className="text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5"
                    style={{ backgroundColor: theme.accentColor }}
                  >
                    <Plus className="w-4 h-4" /> Agendar Turno
                  </button>
                </div>
              </div>

              {/* Calendario Semanal / Mensual */}
              <div
                className="p-4 rounded-2xl border border-zinc-200 space-y-3"
                style={{ backgroundColor: theme.cardColor }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => movePeriod(-1)}
                      className="px-2.5 py-1 rounded-lg border border-zinc-200 text-xs font-semibold hover:bg-zinc-100"
                    >
                      ←
                    </button>
                    <span className="text-sm font-bold capitalize">{periodLabel}</span>
                    <button
                      type="button"
                      onClick={() => movePeriod(1)}
                      className="px-2.5 py-1 rounded-lg border border-zinc-200 text-xs font-semibold hover:bg-zinc-100"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAgendaCursorDate(todayStr);
                        setSelectedAgendaDate(todayStr);
                        setShowAllAgendaDates(false);
                      }}
                      className="px-2.5 py-1 rounded-lg border border-zinc-200 text-xs font-medium hover:bg-zinc-100"
                    >
                      Hoy
                    </button>
                  </div>

                  <div className="flex items-center rounded-xl border border-zinc-200 overflow-hidden text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setAgendaView('week')}
                      className={`px-3 py-1.5 ${
                        agendaView === 'week' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-700'
                      }`}
                    >
                      Semana
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgendaView('month')}
                      className={`px-3 py-1.5 ${
                        agendaView === 'month' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-700'
                      }`}
                    >
                      Mes
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold opacity-70">
                  <div>Lun</div>
                  <div>Mar</div>
                  <div>Mié</div>
                  <div>Jue</div>
                  <div>Vie</div>
                  <div>Sáb</div>
                  <div>Dom</div>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {calendarDays.map(({ dateStr, dt, inCurrentMonth }) => {
                    const dayApts = appointments.filter(
                      (a) => a.date === dateStr && a.status !== 'cancelled'
                    );
                    const isSelected = !showAllAgendaDates && selectedAgendaDate === dateStr;
                    const isToday = dateStr === todayStr;

                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => {
                          setSelectedAgendaDate(dateStr);
                          setShowAllAgendaDates(false);
                        }}
                        className={`p-2 rounded-xl border text-left transition min-h-[58px] flex flex-col justify-between ${
                          isSelected
                            ? 'border-zinc-900 ring-1 ring-zinc-900 bg-zinc-50'
                            : 'border-zinc-200 hover:bg-zinc-50'
                        } ${!inCurrentMonth ? 'opacity-40' : ''}`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className={`text-xs font-bold ${isToday ? 'underline' : ''}`}>
                            {dt.getDate()}
                          </span>
                          {dayApts.length > 0 && (
                            <span
                              className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                              style={{ backgroundColor: theme.primaryColor }}
                            >
                              {dayApts.length}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] opacity-75 truncate">
                          {dayApts.length > 0
                            ? `${dayApts[0].time} ${dayApts[0].clientName.split(' ')[0]}`
                            : 'Libre'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lista de Turnos */}
              <div className="grid gap-3">
                {filteredAppointments.length === 0 ? (
                  <div
                    className="p-6 rounded-2xl border border-zinc-200 text-center text-sm opacity-75 space-y-2"
                    style={{ backgroundColor: theme.cardColor }}
                  >
                    <p>No hay turnos registrados para esta selección.</p>
                    <button
                      type="button"
                      onClick={() => openNewManualModal(selectedAgendaDate || todayStr)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      + Agendar turno en {selectedAgendaDate}
                    </button>
                  </div>
                ) : (
                  filteredAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-2xl border border-zinc-200 flex flex-wrap items-center justify-between gap-4"
                      style={{ backgroundColor: theme.cardColor }}
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className="text-white text-xs font-bold px-2.5 py-1 rounded-lg"
                            style={{ backgroundColor: theme.primaryColor }}
                          >
                            {apt.date} · {apt.time}
                          </span>
                          <h3 className="font-bold">{apt.clientName}</h3>
                          <span className="text-xs opacity-60">{apt.clientPhone}</span>
                        </div>
                        <p className="text-sm opacity-80 mt-1.5">
                          {apt.serviceIds
                            .map((id) => services.find((s) => s.id === id)?.name)
                            .filter(Boolean)
                            .join(' + ') || 'Servicio'}
                        </p>
                        {apt.notes && (
                          <p className="text-xs opacity-65 mt-0.5">{apt.notes}</p>
                        )}
                        {apt.status === 'completed' && (
                          <p className="text-xs text-emerald-700 font-medium mt-1">
                            Cobrado: {formatCurrency(apt.totalPrice)} | Costo insumos:{' '}
                            {formatCurrency(apt.supplyCost)} | Margen:{' '}
                            <strong>{formatCurrency(apt.totalPrice - (apt.supplyCost || 0))}</strong>
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {apt.status === 'confirmed' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => openCloseAppointmentModal(apt)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setAppointments((prev) =>
                                  prev.map((a) =>
                                    a.id === apt.id ? { ...a, status: 'cancelled' } : a
                                  )
                                )
                              }
                              className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                              title="Cancelar turno"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              apt.status === 'completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-zinc-100 text-zinc-500'
                            }`}
                          >
                            {apt.status === 'completed' ? 'Finalizado' : 'Cancelado'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Modal Agendar Turno Manual (WhatsApp / Teléfono) */}
              {showManualAptModal && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                  <form
                    onSubmit={handleCreateManualAppointment}
                    className="bg-white text-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-3"
                  >
                    <h3 className="text-lg font-bold">Agendar Turno Manual</h3>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Nombre del cliente</label>
                      <input
                        type="text"
                        required
                        value={manualApt.clientName}
                        onChange={(e) =>
                          setManualApt((p) => ({ ...p, clientName: e.target.value }))
                        }
                        placeholder="Ej: Camila López"
                        className="w-full border border-zinc-300 rounded-xl px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">WhatsApp / Teléfono</label>
                      <input
                        type="text"
                        value={

          {/* ---------------------------------------------------------------
              TAB 2: SERVICIOS, PRECIOS E IMÁGENES
             --------------------------------------------------------------- */}
          {adminTab === 'services' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Catálogo de Servicios, Precios y Fotos</h2>
                <button
                  onClick={() =>
                    setEditingService({
                      name: '',
                      category: 'Cabello',
                      duration: 45,
                      price: 15000,
                      priceType: 'fixed', // 'fixed' | 'range'
priceMin: 15000,
priceMax: 25000,
                      image: '',
                      description: '',
                      recipe: [],
                    })
                  }
                  className="text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  <Plus className="w-4 h-4" /> Nuevo Servicio
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((srv) => {
                  const estimatedRecipeCost = (srv.recipe || []).reduce((sum, item) => {
                    const sup = supplies.find((s) => s.id === item.supplyId);
                    return sum + (sup ? sup.unitCost * item.qty : 0);
                  }, 0);

                  return (
                    <div
                      key={srv.id}
                      className="rounded-2xl border border-zinc-200 overflow-hidden flex flex-col justify-between"
                      style={{ backgroundColor: theme.cardColor }}
                    >
                      <div>
                        {srv.image && (
                          <img src={srv.image} alt={srv.name} className="w-full h-36 object-cover" />
                        )}
                        <div className="p-5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span
                                className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: `${theme.accentColor}20`, color: theme.accentColor }}
                              >
                                {srv.category}
                              </span>
                              <h3 className="font-bold text-lg mt-1">{srv.name}</h3>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() => setEditingService(JSON.parse(JSON.stringify(srv)))}
                                className="p-2 rounded-lg hover:bg-zinc-100 opacity-75"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setServices((prev) => prev.filter((s) => s.id !== srv.id))}
                                className="p-2 rounded-lg hover:bg-red-50 text-red-500"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center gap-4 text-sm">
                            <span>
                              Precio: <strong>{formatCurrency(srv.price)}</strong>
                            </span>
                            <span>
                              Duración: <strong>{srv.duration} min</strong>
                            </span>
                            <span className="text-emerald-700">
                              Costo insumos: <strong>{formatCurrency(estimatedRecipeCost)}</strong>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------------
              TAB 3: INSUMOS Y STOCK (CON IMÁGENES)
             --------------------------------------------------------------- */}
          {adminTab === 'supplies' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Inventario de Insumos y Productos</h2>
                <button
                  onClick={() =>
                    setEditingSupply({ name: '', unit: 'ml', stock: 1000, minStock: 200, unitCost: 20, image: '' })
                  }
                  className="text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  <Plus className="w-4 h-4" /> Nuevo Insumo
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {supplies.map((sup) => {
                  const isLow = Number(sup.stock) <= Number(sup.minStock);
                  return (
                    <div
                      key={sup.id}
                      className="rounded-2xl border p-4 flex flex-col justify-between"
                      style={{
                        backgroundColor: theme.cardColor,
                        borderColor: isLow ? '#fca5a5' : '#e4e4e7',
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        {sup.image ? (
                          <img
                            src={sup.image}
                            alt={sup.name}
                            className="w-16 h-16 rounded-xl object-cover border border-zinc-200 shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0">
                            <Package className="w-6 h-6 text-zinc-400" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-sm truncate">{sup.name}</h3>
                          <p className="text-xs opacity-70 mt-0.5">
                            Costo: {formatCurrency(sup.unitCost)} / {sup.unit}
                          </p>
                          <p
                            className={`text-sm font-bold mt-1 ${
                              isLow ? 'text-red-600' : 'text-emerald-700'
                            }`}
                          >
                            Stock: {sup.stock} {sup.unit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-1.5 mt-4 pt-3 border-t border-zinc-200/70">
                        <button
                          onClick={() => {
                            setRestockModal(sup);
                            setRestockQty(500);
                            setRestockTotalCost(Math.round(500 * sup.unitCost));
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold"
                        >
                          + Reponer
                        </button>
                        <button
                          onClick={() => setEditingSupply({ ...sup })}
                          className="p-1.5 rounded-lg hover:bg-zinc-100 opacity-75"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSupplies((prev) => prev.filter((s) => s.id !== sup.id))}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------------
              TAB 4: GASTOS Y GANANCIAS
             --------------------------------------------------------------- */}
          {adminTab === 'finances' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold">Balance Financiero y Ganancias</h2>
                <div className="flex gap-1.5 bg-black/[0.04] p-1 rounded-xl">
                  {[
                    { id: 'today', label: 'Hoy' },
                    { id: 'week', label: '7 días' },
                    { id: 'month', label: '30 días' },
                    { id: 'all', label: 'Todo' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFinanceFilter(f.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      style={
                        financeFilter === f.id
                          ? { backgroundColor: theme.primaryColor, color: '#ffffff' }
                          : { opacity: 0.7 }
                      }
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div
                  className="p-5 rounded-2xl border border-zinc-200"
                  style={{ backgroundColor: theme.cardColor }}
                >
                  <p className="text-xs opacity-60 font-semibold uppercase">Ingresos Brutos</p>
                  <p className="text-2xl font-bold mt-1">{formatCurrency(financialMetrics.grossRevenue)}</p>
                  <p className="text-xs opacity-60 mt-1">{financialMetrics.completedCount} turnos cobrados</p>
                </div>

                <div
                  className="p-5 rounded-2xl border border-zinc-200"
                  style={{ backgroundColor: theme.cardColor }}
                >
                  <p className="text-xs opacity-60 font-semibold uppercase">Costo Insumos Usados</p>
                  <p className="text-2xl font-bold text-amber-600 mt-1">
                    -{formatCurrency(financialMetrics.suppliesConsumedCost)}
                  </p>
                  <p className="text-xs opacity-60 mt-1">Descontado por servicio</p>
                </div>

                <div
                  className="p-5 rounded-2xl border border-zinc-200"
                  style={{ backgroundColor: theme.cardColor }}
                >
                  <p className="text-xs opacity-60 font-semibold uppercase">Gastos Operativos</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    -{formatCurrency(financialMetrics.operationalExpenses)}
                  </p>
                  <p className="text-xs opacity-60 mt-1">Alquiler, luz, compras</p>
                </div>

                <div
                  className="p-5 rounded-2xl text-white"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  <p className="text-xs opacity-70 font-semibold uppercase">Ganancia Neta Real</p>
                  <p
                    className={`text-2xl font-bold mt-1 ${
                      financialMetrics.netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {formatCurrency(financialMetrics.netProfit)}
                  </p>
                  <p className="text-xs opacity-70 mt-1">Margen neto: {financialMetrics.margin}%</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <form
                  onSubmit={handleAddExpense}
                  className="p-5 rounded-2xl border border-zinc-200 space-y-3 h-fit"
                  style={{ backgroundColor: theme.cardColor }}
                >
                  <h3 className="font-bold text-base">Registrar Nuevo Gasto</h3>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Fecha</label>
                    <input
                      type="date"
                      value={newExpense.date}
                      onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Categoría</label>
                    <select
                      value={newExpense.category}
                      onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                    >
                      <option>Insumos y Productos</option>
                      <option>Alquiler y Expensas</option>
                      <option>Servicios / Local</option>
                      <option>Herramientas / Equipamiento</option>
                      <option>Marketing / Redes</option>
                      <option>Otros</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Detalle</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Compra de toallas negras"
                      value={newExpense.description}
                      onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Monto ($)</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="15000"
                      value={newExpense.amount}
                      onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full text-white font-semibold py-2.5 rounded-xl text-sm"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    Guardar Gasto
                  </button>
                </form>

                <div
                  className="lg:col-span-2 p-5 rounded-2xl border border-zinc-200"
                  style={{ backgroundColor: theme.cardColor }}
                >
                  <h3 className="font-bold text-base mb-4">Historial de Gastos</h3>
                  <div className="space-y-2.5">
                    {expenses.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-3 rounded-xl bg-black/[0.03] flex items-center justify-between gap-3 text-sm"
                      >
                        <div>
                          <p className="font-semibold">{exp.description}</p>
                          <p className="text-xs opacity-60">
                            {exp.date} • {exp.category}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-red-600">-{formatCurrency(exp.amount)}</span>
                          <button
                            onClick={() => setExpenses((prev) => prev.filter((e) => e.id !== exp.id))}
                            className="opacity-50 hover:text-red-500 hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
{/* =====================================================================
          DÍAS Y HORARIOS DE TRABAJO EDITABLES
         ===================================================================== */}
      {adminTab === 'schedule' && (
        <div
          className="p-6 rounded-2xl border border-zinc-200 space-y-4 mb-6"
          style={{ backgroundColor: theme.cardColor }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold">Días y Horarios de Atención</h2>
              <p className="text-xs opacity-70">
                Activá o desactivá días y ajustá hora de inicio, cierre e intervalo de turnos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSchedule(DEFAULT_SCHEDULE)}
              className="text-xs px-3 py-1.5 rounded-lg border border-zinc-300 hover:bg-zinc-50 transition"
            >
              Restaurar horarios base
            </button>
          </div>

          <div className="space-y-2.5">
            {[
              { key: 1, label: 'Lunes' },
              { key: 2, label: 'Martes' },
              { key: 3, label: 'Miércoles' },
              { key: 4, label: 'Jueves' },
              { key: 5, label: 'Viernes' },
              { key: 6, label: 'Sábado' },
              { key: 0, label: 'Domingo' },
            ].map((day) => {
              const cfg = schedule[day.key] || {
                enabled: false,
                open: '09:00',
                close: '19:00',
                interval: 30,
              };
              return (
                <div
                  key={day.key}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-zinc-200/80"
                >
                  <label className="flex items-center gap-2.5 font-semibold text-sm min-w-[120px]">
                    <input
                      type="checkbox"
                      checked={Boolean(cfg.enabled)}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, enabled: e.target.checked },
                        }))
                      }
                    />
                    <span>{day.label}</span>
                  </label>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span>Abre:</span>
                    <input
                      type="time"
                      disabled={!cfg.enabled}
                      value={cfg.open}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, open: e.target.value },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    />
                    <span>Cierra:</span>
                    <input
                      type="time"
                      disabled={!cfg.enabled}
                      value={cfg.close}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, close: e.target.value },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    />
                    <span>Cada:</span>
                    <select
                      disabled={!cfg.enabled}
                      value={cfg.interval}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, interval: Number(e.target.value) },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    >
                      <option value={15}>15 min</option>
                      <option value={30}>30 min</option>
                      <option value={45}>45 min</option>
                      <option value={60}>60 min</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
{/* =====================================================================
          DÍAS Y HORARIOS DE TRABAJO EDITABLES
         ===================================================================== */}
      {adminTab === 'schedule' && (
        <div
          className="p-6 rounded-2xl border border-zinc-200 space-y-4 mb-6"
          style={{ backgroundColor: theme.cardColor }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold">Días y Horarios de Atención</h2>
              <p className="text-xs opacity-70">
                Activá o desactivá días y ajustá hora de inicio, cierre e intervalo de turnos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSchedule(DEFAULT_SCHEDULE)}
              className="text-xs px-3 py-1.5 rounded-lg border border-zinc-300 hover:bg-zinc-50 transition"
            >
              Restaurar horarios base
            </button>
          </div>

          <div className="space-y-2.5">
            {[
              { key: 1, label: 'Lunes' },
              { key: 2, label: 'Martes' },
              { key: 3, label: 'Miércoles' },
              { key: 4, label: 'Jueves' },
              { key: 5, label: 'Viernes' },
              { key: 6, label: 'Sábado' },
              { key: 0, label: 'Domingo' },
            ].map((day) => {
              const cfg = schedule[day.key] || {
                enabled: false,
                open: '09:00',
                close: '19:00',
                interval: 30,
              };
              return (
                <div
                  key={day.key}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-zinc-200/80"
                >
                  <label className="flex items-center gap-2.5 font-semibold text-sm min-w-[120px]">
                    <input
                      type="checkbox"
                      checked={Boolean(cfg.enabled)}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, enabled: e.target.checked },
                        }))
                      }
                    />
                    <span>{day.label}</span>
                  </label>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span>Abre:</span>
                    <input
                      type="time"
                      disabled={!cfg.enabled}
                      value={cfg.open}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, open: e.target.value },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    />
                    <span>Cierra:</span>
                    <input
                      type="time"
                      disabled={!cfg.enabled}
                      value={cfg.close}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, close: e.target.value },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    />
                    <span>Cada:</span>
                    <select
                      disabled={!cfg.enabled}
                      value={cfg.interval}
                      onChange={(e) =>
                        setSchedule((prev) => ({
                          ...prev,
                          [day.key]: { ...cfg, interval: Number(e.target.value) },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-300 disabled:opacity-40"
                    >
                      <option value={15}>15 min</option>
                      <option value={30}>30 min</option>
                      <option value={45}>45 min</option>
                      <option value={60}>60 min</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}


          
          {/* ---------------------------------------------------------------
              TAB 5: PERSONALIZACIÓN VISUAL Y REDES SOCIALES
             --------------------------------------------------------------- */}
          {adminTab === 'customize' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Identidad y Redes */}
              <div
                className="p-6 rounded-2xl border border-zinc-200 space-y-4"
                style={{ backgroundColor: theme.cardColor }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Identidad y Redes Sociales</h2>
                  <button
                    onClick={() => setTheme(DEFAULT_THEME)}
                    className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restaurar fábrica
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Nombre del Salón</label>
                  <input
                    type="text"
                    value={theme.businessName}
                    onChange={(e) => setTheme({ ...theme, businessName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Subtítulo / Eslogan</label>
                  <input
                    type="text"
                    value={theme.tagline}
                    onChange={(e) => setTheme({ ...theme, tagline: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Usuario de Instagram</label>
                  <div className="relative">
                    <Share2 className="w-4 h-4 opacity-40 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="@smpeluqueria"
                      value={theme.instagramHandle}
                      onChange={(e) => setTheme({ ...theme, instagramHandle: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-zinc-300 bg-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Logotipo (Subir imagen o pegar URL)</label>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-3.5 py-2 rounded-xl border border-zinc-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-black/5">
                      <Upload className="w-4 h-4" /> Subir Logo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files[0], (dataUrl) =>
                            setTheme({ ...theme, logoUrl: dataUrl })
                          )
                        }
                      />
                    </label>
                    <input
                      type="text"
                      placeholder="O pegá el enlace https://..."
                      value={theme.logoUrl}
                      onChange={(e) => setTheme({ ...theme, logoUrl: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 bg-transparent text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Paleta de Colores */}
              <div
                className="p-6 rounded-2xl border border-zinc-200 space-y-4"
                style={{ backgroundColor: theme.cardColor }}
              >
                <h2 className="text-lg font-bold">Paleta de Colores en Tiempo Real</h2>
                <p className="text-xs opacity-70">
                  Hacé clic en cualquier círculo de color para adaptarlo a la estética de {theme.businessName}.
                </p>

                {/* Presets rápidos */}
                <div className="flex flex-wrap gap-2 pb-2">
                  {[
                    { name: 'Clásico Dorado', p: '#18181b', a: '#d97706', bg: '#fafaf9', c: '#ffffff', t: '#18181b' },
                    { name: 'Rosa Nude & Negro', p: '#1f1d20', a: '#db2777', bg: '#fdf2f8', c: '#ffffff', t: '#1f1d20' },
                    { name: 'Verde Esmeralda', p: '#064e3b', a: '#10b981', bg: '#f0fdf4', c: '#ffffff', t: '#064e3b' },
                    { name: 'Azul Marino & Cobre', p: '#0f172a', a: '#ea580c', bg: '#f8fafc', c: '#ffffff', t: '#0f172a' },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() =>
                        setTheme({
                          ...theme,
                          primaryColor: preset.p,
                          accentColor: preset.a,
                          backgroundColor: preset.bg,
                          cardColor: preset.c,
                          textColor: preset.t,
                        })
                      }
                      className="px-3 py-1.5 rounded-lg border border-zinc-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-black/5"
                    >
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.a }} />
                      {preset.name}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { key: 'primaryColor', label: 'Color Principal (Barra y Botones)' },
                    { key: 'accentColor', label: 'Color de Acento (Destacados)' },
                    { key: 'backgroundColor', label: 'Fondo de Pantalla' },
                    { key: 'cardColor', label: 'Fondo de Tarjetas' },
                    { key: 'textColor', label: 'Color de Textos' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between p-3 rounded-xl border border-zinc-200 cursor-pointer"
                    >
                      <span className="text-xs font-semibold">{item.label}</span>
                      <input
                        type="color"
                        value={theme[item.key]}
                        onChange={(e) => setTheme({ ...theme, [item.key]: e.target.value })}
                        className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          MODALES DE EDICIÓN Y CIERRE DE TURNO
         ===================================================================== */}

      {/* Modal Cobrar Turno */}
      {closingAppointment && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white text-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold">Cerrar y Cobrar Turno</h3>
            <p className="text-sm text-zinc-500">
              Cliente: <strong>{closingAppointment.clientName}</strong>
            </p>

            <div>
              <label className="block text-xs font-semibold mb-1">Monto Final Cobrado ($)</label>
              <input
                type="number"
                value={closingFinalPrice}
                onChange={(e) => setClosingFinalPrice(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-300 font-bold text-lg"
              />
            </div>

            <div>
              <p className="text-xs font-semibold mb-2">Insumos utilizados a descontar del stock:</p>
              {closingActualSupplies.length === 0 ? (
                <p className="text-xs text-zinc-400">Este servicio no tiene insumos vinculados.</p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {closingActualSupplies.map((item, idx) => {
                    const sup = supplies.find((s) => s.id === item.supplyId);
                    if (!sup) return null;
                    return (
                      <div key={item.supplyId} className="flex items-center justify-between text-sm">
                        <span>{sup.name}</span>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            value={item.qty}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setClosingActualSupplies((prev) =>
                                prev.map((x, i) => (i === idx ? { ...x, qty: val } : x))
                              );
                            }}
                            className="w-20 px-2 py-1 rounded-lg border border-zinc-300 text-right"
                          />
                          <span className="text-xs text-zinc-500 w-8">{sup.unit}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-100">
              <button
                onClick={() => setClosingAppointment(null)}
                className="px-4 py-2 text-sm text-zinc-500"
              >
                Cancelar
              </button>
              <button
                onClick={confirmCloseAppointment}
                className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-semibold"
              >
                Confirmar Cobro
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Editar / Crear Servicio con Imagen */}
      {editingService && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveService}
            className="bg-white text-zinc-900 rounded-2xl max-w-lg w-full p-6 space-y-4 my-8"
          >
            <h3 className="text-lg font-bold">
              {editingService.id ? 'Editar Servicio' : 'Nuevo Servicio'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Nombre *</label>
                <input
                  type="text"
                  required
                  value={editingService.name}
                  onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Categoría</label>
                <input
                  type="text"
                  value={editingService.category}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tipo de precio</label>
                <select
                  value={editingService.priceType || 'fixed'}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    setEditingService({
                      ...editingService,
                      priceType: nextType,
                      priceMin: editingService.priceMin ?? editingService.price ?? 0,
                      priceMax: editingService.priceMax ?? editingService.price ?? 0,
                    });
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm mb-2"
                >
                  <option value="fixed">Precio fijo</option>
                  <option value="range">Rango (Desde - Hasta)</option>
                </select>

                {(editingService.priceType || 'fixed') === 'fixed' ? (
                  <>
                    <label className="block text-xs font-semibold mb-1">Precio ($)</label>
                    <input
                      type="number"
                      required
                      value={editingService.price}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          price: Number(e.target.value),
                          priceMin: Number(e.target.value),
                          priceMax: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                    />
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Desde ($)</label>
                      <input
                        type="number"
                        required
                        value={editingService.priceMin ?? editingService.price ?? 0}
                        onChange={(e) => {
                          const minVal = Number(e.target.value);
                          setEditingService({
                            ...editingService,
                            priceMin: minVal,
                            price: minVal,
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Hasta ($)</label>
                      <input
                        type="number"
                        required
                        value={editingService.priceMax ?? editingService.price ?? 0}
                        onChange={(e) =>
                          setEditingService({
                            ...editingService,
                            priceMax: Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                      />
                    </div>
                  </div>
                )}
             
              <div>
                <label className="block text-xs font-semibold mb-1">Duración (min)</label>
                <input
                  type="number"
                  step="15"
                  required
                  value={editingService.duration}
                  onChange={(e) =>
                    setEditingService({ ...editingService, duration: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
            </div>

            {/* Imagen del Servicio */}
            <div>
              <label className="block text-xs font-semibold mb-1">Imagen del Servicio</label>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer px-3 py-2 rounded-xl border border-zinc-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-zinc-50 shrink-0">
                  <Upload className="w-4 h-4" /> Subir Foto
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files[0], (dataUrl) =>
                        setEditingService({ ...editingService, image: dataUrl })
                      )
                    }
                  />
                </label>
                <input
                  type="text"
                  placeholder="O pegá link de imagen..."
                  value={editingService.image || ''}
                  onChange={(e) => setEditingService({ ...editingService, image: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
              </div>
              {editingService.image && (
                <img
                  src={editingService.image}
                  alt="Vista previa"
                  className="mt-2 h-28 w-full object-cover rounded-xl border border-zinc-200"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Descripción</label>
              <textarea
                rows="2"
                value={editingService.description}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
              />
            </div>

            {/* Receta de Insumos */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold">Receta de Insumos (Descuento automático)</label>
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      ...editingService,
                      recipe: [
                        ...(editingService.recipe || []),
                        { supplyId: supplies[0]?.id || '', qty: 10 },
                      ],
                    })
                  }
                  className="text-xs font-bold text-amber-600"
                >
                  + Agregar Insumo
                </button>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {(editingService.recipe || []).map((r, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={r.supplyId}
                      onChange={(e) => {
                        const updated = [...editingService.recipe];
                        updated[idx].supplyId = e.target.value;
                        setEditingService({ ...editingService, recipe: updated });
                      }}
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-zinc-300 text-xs"
                    >
                      {supplies.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.unit})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={r.qty}
                      onChange={(e) => {
                        const updated = [...editingService.recipe];
                        updated[idx].qty = Number(e.target.value);
                        setEditingService({ ...editingService, recipe: updated });
                      }}
                      className="w-20 px-2 py-1.5 rounded-lg border border-zinc-300 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingService({
                          ...editingService,
                          recipe: editingService.recipe.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 text-sm text-zinc-500"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-zinc-900 text-white px-5 py-2 rounded-xl text-sm font-semibold"
              >
                Guardar Servicio
              </button>
            </div>
            </div>
          </form>
        </div>
      )}

      {/* Modal Editar / Crear Insumo con Imagen */}
      {editingSupply && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSupply}
            className="bg-white text-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold">{editingSupply.id ? 'Editar Insumo' : 'Nuevo Insumo'}</h3>

            <div>
              <label className="block text-xs font-semibold mb-1">Nombre del Producto *</label>
              <input
                type="text"
                required
                value={editingSupply.name}
                onChange={(e) => setEditingSupply({ ...editingSupply, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
              />
            </div>

            {/* Imagen del Insumo */}
            <div>
              <label className="block text-xs font-semibold mb-1">Imagen del Producto</label>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer px-3 py-2 rounded-xl border border-zinc-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-zinc-50 shrink-0">
                  <Upload className="w-4 h-4" /> Subir Foto
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files[0], (dataUrl) =>
                        setEditingSupply({ ...editingSupply, image: dataUrl })
                      )
                    }
                  />
                </label>
                <input
                  type="text"
                  placeholder="O pegá link de imagen..."
                  value={editingSupply.image || ''}
                  onChange={(e) => setEditingSupply({ ...editingSupply, image: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
              </div>
              {editingSupply.image && (
                <img
                  src={editingSupply.image}
                  alt="Vista previa"
                  className="mt-2 h-24 w-24 object-cover rounded-xl border border-zinc-200"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Unidad (ml, g, unid)</label>
                <input
                  type="text"
                  required
                  value={editingSupply.unit}
                  onChange={(e) => setEditingSupply({ ...editingSupply, unit: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Costo por Unidad ($)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editingSupply.unitCost}
                  onChange={(e) =>
                    setEditingSupply({ ...editingSupply, unitCost: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Stock Actual</label>
                <input
                  type="number"
                  required
                  value={editingSupply.stock}
                  onChange={(e) => setEditingSupply({ ...editingSupply, stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Alerta Stock Mínimo</label>
                <input
                  type="number"
                  required
                  value={editingSupply.minStock}
                  onChange={(e) =>
                    setEditingSupply({ ...editingSupply, minStock: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setEditingSupply(null)}
                className="px-4 py-2 text-sm text-zinc-500"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-zinc-900 text-white px-5 py-2 rounded-xl text-sm font-semibold"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Reponer Stock */}
      {restockModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleRestockSubmit}
            className="bg-white text-zinc-900 rounded-2xl max-w-sm w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold">Reponer Stock</h3>
            <p className="text-sm text-zinc-500">{restockModal.name}</p>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Cantidad que ingresa ({restockModal.unit})
              </label>
              <input
                type="number"
                required
                min="1"
                value={restockQty}
                onChange={(e) => setRestockQty(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Costo total de esta compra ($)</label>
              <input
                type="number"
                min="0"
                value={restockTotalCost}
                onChange={(e) => setRestockTotalCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                checked={restockAddExpense}
                onChange={(e) => setRestockAddExpense(e.target.checked)}
                className="rounded"
              />
              Registrar automáticamente en la planilla de Gastos
            </label>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setRestockModal(null)}
                className="px-4 py-2 text-sm text-zinc-500"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-semibold"
              >
                Confirmar Ingreso
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
