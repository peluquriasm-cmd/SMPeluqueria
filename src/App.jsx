import React, { useState, useEffect, useMemo } from 'react';
import {
  Scissors, Calendar, Clock, User, Phone, Plus, Trash2, Edit3, Check, X,
  DollarSign, Package, TrendingUp, TrendingDown, AlertTriangle, Lock, Unlock,
  Download, Search, CheckCircle2, Sparkles, Receipt, BarChart3, ArrowRight,
  Palette, Image as ImageIcon, Upload, RotateCcw, Share2, ExternalLink
} from 'lucide-react';

// --- CONFIGURACIÓN VISUAL POR DEFECTO ---
const DEFAULT_THEME = {
  businessName: 'SM Peluquería',
  tagline: 'Estilo, precisión y cuidado capilar',
  instagramHandle: '@smpeluqueria',
  whatsappNumber: '5491100000000',
  logoUrl: '',
  primaryColor: '#18181b',
  accentColor: '#d97706',
  backgroundColor: '#fafaf9',
  cardColor: '#ffffff',
  textColor: '#18181b',
};

const DEFAULT_SCHEDULE = {
  1: { enabled: true, open: '09:00', close: '19:00', interval: 30 },
  2: { enabled: true, open: '09:00', close: '19:00', interval: 30 },
  3: { enabled: true, open: '09:00', close: '19:00', interval: 30 },
  4: { enabled: true, open: '09:00', close: '19:00', interval: 30 },
  5: { enabled: true, open: '09:00', close: '19:00', interval: 30 },
  6: { enabled: true, open: '09:00', close: '15:00', interval: 30 },
  0: { enabled: false, open: '09:00', close: '13:00', interval: 30 },
};

// --- DATOS INICIALES PRECARGADOS ---
const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    name: 'Corte Clásico & Styling',
    category: 'Cabello',
    duration: 45,
    price: 15000,
    image: '[https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80)',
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
    image: '[https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80)',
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
    image: '[https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80)',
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
    image: '[https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80)',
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
    image: '[https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=400&q=80)',
  },
  {
    id: 'sup-2',
    name: 'Tintura en Crema (Tonos Base)',
    unit: 'g',
    stock: 480,
    minStock: 180,
    unitCost: 95,
    image: '[https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=400&q=80)',
  },
  {
    id: 'sup-3',
    name: 'Oxidante en Crema 20 Vol',
    unit: 'ml',
    stock: 1200,
    minStock: 300,
    unitCost: 18,
    image: '[https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80)',
  },
  {
    id: 'sup-4',
    name: 'Cera / Pomada Mate Styling',
    unit: 'g',
    stock: 300,
    minStock: 80,
    unitCost: 45,
    image: '[https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1626808642875-0aa545482dfb?auto=format&fit=crop&w=400&q=80)',
  },
  {
    id: 'sup-5',
    name: 'Hojas de Afeitar Descartables',
    unit: 'unid',
    stock: 45,
    minStock: 15,
    unitCost: 350,
    image: '[https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80)',
  },
  {
    id: 'sup-6',
    name: 'Máscara Capilar Keratina',
    unit: 'g',
    stock: 850,
    minStock: 200,
    unitCost: 38,
    image: '[https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80](https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80)',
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

  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('sm_schedule_v1');
    return saved ? JSON.parse(saved) : DEFAULT_SCHEDULE;
  });

  useEffect(() => localStorage.setItem('sm_theme_v1', JSON.stringify(theme)), [theme]);
  useEffect(() => localStorage.setItem('sm_services_v1', JSON.stringify(services)), [services]);
  useEffect(() => localStorage.setItem('sm_supplies_v1', JSON.stringify(supplies)), [supplies]);
  useEffect(() => localStorage.setItem('sm_appointments_v1', JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem('sm_expenses_v1', JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem('sm_schedule_v1', JSON.stringify(schedule)), [schedule]);

  // --- NAVEGACIÓN ---
  const [viewMode, setViewMode] = useState('client');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [adminTab, setAdminTab] = useState('agenda');
  const [copiedLink, setCopiedLink] = useState(false);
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
  const [clientTab, setClientTab] = useState('book');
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
      id: `apt-${Date.now()}`,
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

  const downloadReceipt = (apt) => {
    const srvNames = apt.serviceIds
      .map((id) => services.find((s) => s.id === id)?.name)
      .filter(Boolean)
      .join(' + ');

    const content = [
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
                <Scissors className="w-5 h-5 text-white"/>
              </div>
            )}
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">{theme.businessName}</h1>
              <p className="text-xs opacity-75 mt-1">{theme.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyShareLink}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 transition"
              title="Copiar enlace para pegar en Instagram o WhatsApp"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400"/> : <Share2 className="w-3.5 h-3.5"/>}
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
                {isAdminAuthenticated ? <Unlock className="w-3.5 h-3.5"/> : <Lock className="w-3.5 h-3.5"/>}
                Administración
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          VISTA 1: CLIENTE
         ===================================================================== */}
      {viewMode === 'client' && (
        <main className="max-w-4xl mx-auto px-4 py-8">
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
