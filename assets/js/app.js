/* Heroes Fleet — Application logic (vanilla JS + Chart.js + Lucide) */
/* Sections: constants/data, state, utils, routing, views, tables, CRUD, charts */

    'use strict';

    /* =========================================================================
       1. CONSTANTS, FALLBACK ASSETS & DEFAULT DATASET
       ========================================================================= */
    const STORAGE_KEY = 'heroes_fleet_prod_state_v1';

    const AVATAR_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="40" fill="#4F46E5"/><circle cx="40" cy="30" r="14" fill="#E0E7FF"/><path d="M16 70c4-15 16-22 24-22s20 7 24 22" fill="#E0E7FF"/></svg>`
    );

    const VEHICLE_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" rx="10" fill="#EEF2FF"/><rect x="18" y="24" width="56" height="32" rx="4" fill="#4F46E5"/><path d="M74 34h18l10 12v10H74V34z" fill="#6366F1"/><circle cx="36" cy="58" r="8" fill="#1E1B4B"/><circle cx="88" cy="58" r="8" fill="#1E1B4B"/></svg>`
    );

    const DEFAULT_STATE = {
      profile: {
        name: 'Raka Pratama',
        email: 'raka.pratama@heroesfleet.io',
        role: 'VP of Fleet Operations',
        company: 'Heroes Fleet Logistics',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80',
        plan: 'Pro Fleet',
        alertsEmail: true,
        alertsMaintenance: true,
        alertsEmission: false,
      },
      notifications: [
        {
          id: 'ntf-1',
          title: 'Target Efisiensi Armada Tercapai',
          message: 'Armada #WO 123456 mencatat performa 85% dengan revenue $56.780 bulan ini.',
          time: '5 menit lalu',
          type: 'success',
          read: false,
        },
        {
          id: 'ntf-2',
          title: 'Peringatan Performa Rendah',
          message: 'Armada #WO 092639 turun ke performa 22%. Disarankan inspeksi mesin segera.',
          time: '42 menit lalu',
          type: 'warning',
          read: false,
        },
        {
          id: 'ntf-3',
          title: 'Work Order Maintenance Selesai',
          message: 'Penggantian sistem rem pada Volvo FH16 Aero telah diverifikasi teknisi.',
          time: '2 jam lalu',
          type: 'info',
          read: false,
        },
        {
          id: 'ntf-4',
          title: 'Laporan Emisi CO2 Kuartal Siap',
          message: 'Rata-rata emisi berhasil ditekan turun 0,5% ke level 7.000T.',
          time: 'Kemarin',
          type: 'info',
          read: true,
        },
      ],
      fleets: [
        {
          id: 'FL-001',
          code: '# WO 123456',
          vehicleName: 'Volvo FH16 Aero Heavy',
          region: 'Jakarta — Surabaya',
          performance: 85,
          revenue: 56780,
          trend: 'up',
          co2: 520,
          status: 'Optimal',
          driver: 'Budi Santoso',
          image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-002',
          code: '# WO 736252',
          vehicleName: 'Scania R500 V8 Cargo',
          region: 'Bandung — Semarang',
          performance: 75,
          revenue: 48780,
          trend: 'up',
          co2: 610,
          status: 'Optimal',
          driver: 'Dimas Wijaya',
          image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-003',
          code: '# WO 876394',
          vehicleName: 'Mercedes Actros L',
          region: 'Surabaya — Denpasar',
          performance: 65,
          revenue: 26500,
          trend: 'down',
          co2: 740,
          status: 'Perlu Pantauan',
          driver: 'Hendra Gunawan',
          image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-004',
          code: '# WO 834564',
          vehicleName: 'Isuzu Giga FVR Express',
          region: 'Medan — Pekanbaru',
          performance: 45,
          revenue: 30700,
          trend: 'down',
          co2: 890,
          status: 'Perlu Pantauan',
          driver: 'Fajar Nugroho',
          image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-005',
          code: '# WO 092639',
          vehicleName: 'Hino Ranger FM 280',
          region: 'Makassar — Parepare',
          performance: 22,
          revenue: 40000,
          trend: 'down',
          co2: 960,
          status: 'Kritis',
          driver: 'Arif Hidayat',
          image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-006',
          code: '# WO 554120',
          vehicleName: 'Rivian EDV-700 Electric',
          region: 'Jabodetabek Urban Hub',
          performance: 92,
          revenue: 64200,
          trend: 'up',
          co2: 110,
          status: 'Optimal',
          driver: 'Siti Rahmawati',
          image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-007',
          code: '# WO 419802',
          vehicleName: 'MAN TGX EfficientLine',
          region: 'Semarang — Yogyakarta',
          performance: 79,
          revenue: 51300,
          trend: 'up',
          co2: 580,
          status: 'Optimal',
          driver: 'Eko Prasetyo',
          image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'FL-008',
          code: '# WO 308911',
          vehicleName: 'DAF XF Super Space',
          region: 'Palembang — Lampung',
          performance: 58,
          revenue: 33400,
          trend: 'up',
          co2: 690,
          status: 'Perlu Pantauan',
          driver: 'Rizky Maulana',
          image: 'https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=400&q=80',
        },
      ],
      vehicles: [
        {
          id: 'VH-101',
          plate: 'B 9412 HF',
          model: 'Volvo FH16 Aero Heavy',
          type: 'Heavy Truck',
          fuelType: 'Diesel Euro 6',
          mileage: 84210,
          efficiency: 88,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'VH-102',
          plate: 'D 8120 KL',
          model: 'Scania R500 V8 Cargo',
          type: 'Heavy Truck',
          fuelType: 'Diesel Euro 6',
          mileage: 63940,
          efficiency: 81,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'VH-103',
          plate: 'L 7734 MX',
          model: 'Rivian EDV-700 Electric',
          type: 'Electric Van',
          fuelType: 'Electric EV',
          mileage: 29400,
          efficiency: 96,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'VH-104',
          plate: 'B 5091 TR',
          model: 'Mercedes Actros L',
          type: 'Container Truck',
          fuelType: 'Diesel B35',
          mileage: 112500,
          efficiency: 69,
          status: 'In Service',
          image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'VH-105',
          plate: 'H 4421 ZP',
          model: 'Isuzu Giga FVR Express',
          type: 'Box Truck',
          fuelType: 'Diesel B35',
          mileage: 95120,
          efficiency: 74,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80',
        },
        {
          id: 'VH-106',
          plate: 'DD 2098 WQ',
          model: 'Hino Ranger FM 280',
          type: 'Heavy Truck',
          fuelType: 'Diesel B35',
          mileage: 148900,
          efficiency: 52,
          status: 'Idle',
          image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=400&q=80',
        },
      ],
      trips: [
        {
          id: 'TR-401',
          route: 'Jakarta Hub → Surabaya Port',
          fleetCode: '# WO 123456',
          driver: 'Budi Santoso',
          driverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
          distanceKm: 785,
          revenue: 14200,
          date: '2026-12-10',
          status: 'Completed',
        },
        {
          id: 'TR-402',
          route: 'Bandung DC → Semarang Industrial',
          fleetCode: '# WO 736252',
          driver: 'Dimas Wijaya',
          driverAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
          distanceKm: 368,
          revenue: 8650,
          date: '2026-12-11',
          status: 'In Transit',
        },
        {
          id: 'TR-403',
          route: 'Surabaya → Denpasar Coldchain',
          fleetCode: '# WO 876394',
          driver: 'Hendra Gunawan',
          driverAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
          distanceKm: 418,
          revenue: 9800,
          date: '2026-12-11',
          status: 'In Transit',
        },
        {
          id: 'TR-404',
          route: 'Jabodetabek Last-Mile EV Loop',
          fleetCode: '# WO 554120',
          driver: 'Siti Rahmawati',
          driverAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
          distanceKm: 142,
          revenue: 5400,
          date: '2026-12-11',
          status: 'Completed',
        },
        {
          id: 'TR-405',
          route: 'Medan Cargo → Pekanbaru Terminal',
          fleetCode: '# WO 834564',
          driver: 'Fajar Nugroho',
          driverAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=120&q=80',
          distanceKm: 650,
          revenue: 11300,
          date: '2026-12-09',
          status: 'Delayed',
        },
        {
          id: 'TR-406',
          route: 'Semarang → Yogyakarta Logistics',
          fleetCode: '# WO 419802',
          driver: 'Eko Prasetyo',
          driverAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
          distanceKm: 130,
          revenue: 4150,
          date: '2026-12-12',
          status: 'Scheduled',
        },
      ],
      maintenance: [
        {
          id: 'MT-801',
          workOrder: 'MNT-2026-881',
          vehicle: 'Volvo FH16 Aero Heavy',
          category: 'Maintenance',
          service: 'Overhaul Sistem Rem & Kalibrasi Sensor',
          technician: 'Andi Kurniawan',
          cost: 12400,
          date: '2026-12-08',
          priority: 'High',
          status: 'Completed',
        },
        {
          id: 'MT-802',
          workOrder: 'MNT-2026-882',
          vehicle: 'Mercedes Actros L',
          category: 'Maintenance',
          service: 'Penggantian Turbocharger & Filter Oli',
          technician: 'Teguh Saputra',
          cost: 19600,
          date: '2026-12-11',
          priority: 'Critical',
          status: 'In Progress',
        },
        {
          id: 'MT-803',
          workOrder: 'MNT-2026-883',
          vehicle: 'Scania R500 V8 Cargo',
          category: 'Labour Cost',
          service: 'Inspeksi Berkala 60.000 KM & Tenaga Ahli',
          technician: 'Yusuf Hakim',
          cost: 25000,
          date: '2026-12-10',
          priority: 'Medium',
          status: 'Completed',
        },
        {
          id: 'MT-804',
          workOrder: 'MNT-2026-884',
          vehicle: 'Isuzu Giga FVR Express',
          category: 'Fuel',
          service: 'Alokasi Bahan Bakar & Aditif Euro 6',
          technician: 'Logistik Pusat',
          cost: 15000,
          date: '2026-12-11',
          priority: 'Low',
          status: 'Completed',
        },
        {
          id: 'MT-805',
          workOrder: 'MNT-2026-885',
          vehicle: 'Hino Ranger FM 280',
          category: 'Other',
          service: 'Pengujian Emisi & Perpanjangan KIR',
          technician: 'Dinas Operasional',
          cost: 3000,
          date: '2026-12-13',
          priority: 'Medium',
          status: 'Scheduled',
        },
      ],
    };

    /* =========================================================================
       2. GLOBAL RUNTIME STATE & DEFENSIVE STORAGE
       ========================================================================= */
    let appState = loadState();
    let currentRoute = 'analytics-finance';
    let analyticsExpanded = true;
    let revenueTimeframe = 'YEAR';
    let co2Timeframe = 'YEAR';
    let globalPeriod = 'year';
    let activeCrossFilter = null; // e.g., { type: 'tier' | 'category', value: 'Optimal', label: 'Tier: Optimal' }

    const widgetVisibility = {
      kpi: true,
      charts: true,
      bottom: true,
    };

    // Table UI state per entity (search, filter, sort, pagination, bulk selection)
    const tableState = {
      fleets: { search: '', filter: 'ALL', sortKey: 'performance', sortDir: 'desc', page: 1, perPage: 5, selected: [] },
      vehicles: { search: '', filter: 'ALL', sortKey: 'efficiency', sortDir: 'desc', page: 1, perPage: 5, selected: [] },
      trips: { search: '', filter: 'ALL', sortKey: 'date', sortDir: 'desc', page: 1, perPage: 5, selected: [] },
      maintenance: { search: '', filter: 'ALL', sortKey: 'date', sortDir: 'desc', page: 1, perPage: 5, selected: [] },
    };

    // Chart.js Registry for Zero Canvas Collision
    window.chartInstances = {};

    // Current CRUD modal context
    let crudContext = { entity: null, mode: 'create', id: null };
    let pendingConfirmCallback = null;

    function cloneDeep(obj) {
      return JSON.parse(JSON.stringify(obj));
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return cloneDeep(DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        if (
          !parsed ||
          typeof parsed !== 'object' ||
          !Array.isArray(parsed.fleets) ||
          !Array.isArray(parsed.vehicles) ||
          !Array.isArray(parsed.trips) ||
          !Array.isArray(parsed.maintenance) ||
          !parsed.profile
        ) {
          return cloneDeep(DEFAULT_STATE);
        }
        return parsed;
      } catch (err) {
        return cloneDeep(DEFAULT_STATE);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (err) {
        // Silently ignore quota errors in restricted sandboxes
      }
    }

    /* =========================================================================
       3. SECURITY, FORMATTERS & UTILITIES
       ========================================================================= */
    function escapeHtml(value) {
      if (value === null || value === undefined) return '';
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatCurrency(num, compact = false) {
      const n = Number(num) || 0;
      if (compact) {
        if (Math.abs(n) >= 1000000) return '$' + (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        if (Math.abs(n) >= 1000) return '$' + Math.round(n / 1000) + 'K';
        return '$' + Math.round(n);
      }
      return '$' + n.toLocaleString('de-DE');
    }

    function formatNumber(num) {
      return (Number(num) || 0).toLocaleString('de-DE');
    }

    function getPerformanceColor(rate) {
      if (rate >= 70) return { bar: '#4F46E5', text: 'text-brand-700', bg: 'bg-brand-50' };
      if (rate >= 45) return { bar: '#F59E0B', text: 'text-amber-700', bg: 'bg-amber-50' };
      return { bar: '#EF4444', text: 'text-rose-700', bg: 'bg-rose-50' };
    }

    function getStatusBadge(status) {
      const s = String(status || '');
      const map = {
        Optimal: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        'In Transit': 'bg-brand-50 text-brand-700 border-brand-200',
        'In Progress': 'bg-brand-50 text-brand-700 border-brand-200',
        Scheduled: 'bg-sky-50 text-sky-700 border-sky-200',
        'Perlu Pantauan': 'bg-amber-50 text-amber-700 border-amber-200',
        'In Service': 'bg-amber-50 text-amber-700 border-amber-200',
        Idle: 'bg-slate-100 text-slate-600 border-slate-200',
        Kritis: 'bg-rose-50 text-rose-700 border-rose-200',
        Delayed: 'bg-rose-50 text-rose-700 border-rose-200',
        Critical: 'bg-rose-50 text-rose-700 border-rose-200',
        High: 'bg-amber-50 text-amber-700 border-amber-200',
        Medium: 'bg-brand-50 text-brand-700 border-brand-200',
        Low: 'bg-slate-100 text-slate-600 border-slate-200',
      };
      const cls = map[s] || 'bg-slate-100 text-slate-700 border-slate-200';
      return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${cls}">${escapeHtml(s)}</span>`;
    }

    function animateCountUp(element, targetValue, prefix = '', suffix = '', duration = 550) {
      if (!element) return;
      const startTime = performance.now();
      const target = Number(targetValue) || 0;

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        element.textContent = `${prefix}${current.toLocaleString('de-DE')}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }

    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      if (!container) return;

      const styles = {
        success: { bg: 'bg-slate-900 text-white border-emerald-500/40', icon: 'check-circle-2', iconColor: 'text-emerald-400' },
        error: { bg: 'bg-slate-900 text-white border-rose-500/40', icon: 'alert-circle', iconColor: 'text-rose-400' },
        info: { bg: 'bg-slate-900 text-white border-brand-400/40', icon: 'info', iconColor: 'text-brand-400' },
        warning: { bg: 'bg-slate-900 text-white border-amber-400/40', icon: 'alert-triangle', iconColor: 'text-amber-400' },
      };
      const st = styles[type] || styles.success;

      const toast = document.createElement('div');
      toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl text-xs font-medium max-w-sm animate-stagger ${st.bg}`;
      toast.innerHTML = `
        <i data-lucide="${st.icon}" class="w-4 h-4 shrink-0 ${st.iconColor}"></i>
        <span class="leading-snug">${escapeHtml(message)}</span>
      `;
      container.appendChild(toast);
      refreshIcons();

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3200);
    }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    /* =========================================================================
       4. LIVE FINANCIAL CALCULATIONS (SYNCED WITH CRUD)
       ========================================================================= */
    function computeLiveMetrics() {
      const periodMultiplier = { today: 0.22, week: 0.45, month: 0.72, year: 1.0 }[globalPeriod] || 1.0;

      // Expenses dynamically derived from maintenance categories + baseline operational overhead
      const catTotals = { Maintenance: 0, 'Labour Cost': 0, Fuel: 0, Other: 0 };
      appState.maintenance.forEach((m) => {
        const key = catTotals.hasOwnProperty(m.category) ? m.category : 'Other';
        catTotals[key] += Number(m.cost) || 0;
      });

      const baseExpenses = catTotals.Maintenance + catTotals['Labour Cost'] + catTotals.Fuel + catTotals.Other;
      // Add operational baseline to align visually with $124K default scale while still responding immediately to CRUD
      const totalExpenses = Math.round((baseExpenses + 49000) * periodMultiplier);
      const fleetRevenueSum = appState.fleets.reduce((sum, f) => sum + (Number(f.revenue) || 0), 0);
      const tripRevenueSum = appState.trips.reduce((sum, t) => sum + (Number(t.revenue) || 0), 0);
      const totalRevenue = Math.round((fleetRevenueSum * 0.28 + tripRevenueSum * 0.15) * periodMultiplier);
      const totalProfit = Math.max(12000, Math.round((totalRevenue * 1.34) - (baseExpenses * 0.12)));
      const labourHours = Math.round((240000 + appState.vehicles.length * 10000) * periodMultiplier);
      const avgPerformance = appState.fleets.length
        ? Math.round(appState.fleets.reduce((s, f) => s + (Number(f.performance) || 0), 0) / appState.fleets.length)
        : 0;
      const avgCo2 = appState.fleets.length
        ? Math.round(appState.fleets.reduce((s, f) => s + (Number(f.co2) || 0), 0) * 1.38 * periodMultiplier)
        : 7000;

      return {
        totalExpenses,
        totalProfit,
        totalRevenue,
        labourHours,
        avgPerformance,
        avgCo2,
        expenseBreakdown: [
          { label: 'Maintenance', value: Math.round(catTotals.Maintenance * periodMultiplier), color: '#4F46E5' },
          { label: 'Labour Cost', value: Math.round(catTotals['Labour Cost'] * periodMultiplier), color: '#8B5CF6' },
          { label: 'Fuel', value: Math.round(catTotals.Fuel * periodMultiplier), color: '#F59E0B' },
          { label: 'Other', value: Math.round(catTotals.Other * periodMultiplier), color: '#06B6D4' },
        ],
      };
    }

    /* =========================================================================
       5. CHART.JS LIFECYCLE & CUSTOM CROSSHAIR PLUGIN
       ========================================================================= */
    const verticalCrosshairPlugin = {
      id: 'verticalCrosshair',
      afterDatasetsDraw(chart) {
        if (chart.config.type !== 'line') return;
        const tooltip = chart.tooltip;
        if (!tooltip || !tooltip._active || !tooltip._active.length) return;
        const activePoint = tooltip._active[0];
        const ctx = chart.ctx;
        const x = activePoint.element.x;
        const topY = chart.scales.y.top;
        const bottomY = chart.scales.y.bottom;

        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(x, topY);
        ctx.lineTo(x, bottomY);
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(79, 70, 229, 0.38)';
        ctx.stroke();
        ctx.restore();
      },
    };

    if (window.Chart) {
      Chart.register(verticalCrosshairPlugin);
    }

    function destroyAllCharts() {
      Object.keys(window.chartInstances).forEach((key) => {
        try {
          if (window.chartInstances[key]) {
            window.chartInstances[key].destroy();
          }
        } catch (e) {}
        delete window.chartInstances[key];
      });
    }

    function safeCreateChart(canvasId, config) {
      const canvas = document.getElementById(canvasId);
      if (!canvas || !window.Chart) return null;
      if (window.chartInstances[canvasId]) {
        try {
          window.chartInstances[canvasId].destroy();
        } catch (e) {}
        delete window.chartInstances[canvasId];
      }
      const ctx = canvas.getContext('2d');
      const instance = new Chart(ctx, config);
      window.chartInstances[canvasId] = instance;
      return instance;
    }

    /* =========================================================================
       6. HEADER & SIDEBAR INTERACTIONS
       ========================================================================= */
    function renderTopbarProfile() {
      const p = appState.profile;
      const setEl = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
      setEl('topbarUserName', p.name);
      setEl('topbarUserEmail', p.email);
      setEl('dropdownUserName', p.name);
      setEl('dropdownUserRole', p.role);
      const av = document.getElementById('topbarAvatar');
      if (av) av.src = p.avatar || AVATAR_FALLBACK;
    }

    function renderNotifications() {
      const unreadCount = appState.notifications.filter((n) => !n.read).length;
      const badge = document.getElementById('notifBadgeDot');
      const pill = document.getElementById('notifUnreadPill');
      const list = document.getElementById('notifDropdownList');

      if (badge) {
        badge.textContent = unreadCount;
        badge.classList.toggle('hidden', unreadCount === 0);
      }
      if (pill) pill.textContent = `${unreadCount} Baru`;

      if (list) {
        if (!appState.notifications.length) {
          list.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Tidak ada notifikasi.</div>`;
        } else {
          list.innerHTML = appState.notifications.map((n) => `
            <div onclick="markNotificationRead('${escapeHtml(n.id)}')" class="px-4 py-3 flex items-start gap-3 hover:bg-slate-50 cursor-pointer transition ${n.read ? 'opacity-65' : 'bg-brand-50/25'}">
              <span class="w-2 h-2 mt-1.5 rounded-full shrink-0 ${n.read ? 'bg-slate-300' : (n.type === 'warning' ? 'bg-amber-500' : 'bg-brand-600')}"></span>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-semibold text-slate-800">${escapeHtml(n.title)}</p>
                <p class="text-[11px] text-slate-500 mt-0.5 leading-relaxed">${escapeHtml(n.message)}</p>
                <span class="text-[10px] text-slate-400 mt-1 block">${escapeHtml(n.time)}</span>
              </div>
            </div>
          `).join('');
        }
      }

      // Schedule dropdown synced with trips & maintenance
      const schedList = document.getElementById('scheduleDropdownList');
      if (schedList) {
        const items = [
          ...appState.trips.slice(0, 2).map((t) => ({ title: t.route, meta: `${t.fleetCode} • ${t.status}`, icon: 'map-pin', color: 'text-brand-600 bg-brand-50' })),
          ...appState.maintenance.slice(0, 2).map((m) => ({ title: m.service, meta: `${m.vehicle} • ${m.date}`, icon: 'wrench', color: 'text-amber-600 bg-amber-50' })),
        ];
        schedList.innerHTML = items.map((it) => `
          <div class="px-4 py-2.5 flex items-start gap-2.5 hover:bg-slate-50">
            <div class="w-7 h-7 rounded-lg ${it.color} flex items-center justify-center shrink-0 mt-0.5">
              <i data-lucide="${it.icon}" class="w-3.5 h-3.5"></i>
            </div>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(it.title)}</p>
              <p class="text-[11px] text-slate-500 truncate">${escapeHtml(it.meta)}</p>
            </div>
          </div>
        `).join('');
      }
      refreshIcons();
    }

    function markNotificationRead(id) {
      const target = appState.notifications.find((n) => n.id === id);
      if (target && !target.read) {
        target.read = true;
        saveState();
        renderNotifications();
      }
    }

    function markAllNotificationsRead() {
      appState.notifications.forEach((n) => { n.read = true; });
      saveState();
      renderNotifications();
      showToast('Semua notifikasi ditandai sudah dibaca.', 'info');
    }

    function toggleDropdown(id) {
      const target = document.getElementById(id);
      if (!target) return;
      const isHidden = target.classList.contains('hidden');
      closeAllDropdowns();
      if (isHidden) target.classList.remove('hidden');
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.dropdown-panel').forEach((el) => el.classList.add('hidden'));
      const gSearch = document.getElementById('globalSearchDropdown');
      if (gSearch) gSearch.classList.add('hidden');
    }

    function toggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      const backdrop = document.getElementById('mobileSidebarBackdrop');
      if (!sidebar) return;

      if (window.innerWidth < 1024) {
        const isClosed = sidebar.classList.contains('-translate-x-full');
        sidebar.classList.toggle('-translate-x-full', !isClosed);
        if (backdrop) backdrop.classList.toggle('hidden', !isClosed);
      } else {
        sidebar.classList.toggle('sidebar-collapsed');
        setTimeout(() => {
          Object.values(window.chartInstances).forEach((ch) => { if (ch && ch.resize) ch.resize(); });
        }, 230);
      }
    }

    function closeMobileSidebar() {
      const sidebar = document.getElementById('sidebar');
      const backdrop = document.getElementById('mobileSidebarBackdrop');
      if (sidebar) sidebar.classList.add('-translate-x-full');
      if (backdrop) backdrop.classList.add('hidden');
    }

    function toggleAnalyticsAccordion() {
      const submenu = document.getElementById('analyticsSubmenu');
      const chevron = document.getElementById('analyticsChevron');
      if (!submenu) return;
      analyticsExpanded = !analyticsExpanded;
      submenu.style.maxHeight = analyticsExpanded ? '220px' : '0px';
      submenu.style.opacity = analyticsExpanded ? '1' : '0';
      if (chevron) chevron.style.transform = analyticsExpanded ? 'rotate(0deg)' : 'rotate(-90deg)';
    }

    function handleGlobalSearch(query) {
      const dropdown = document.getElementById('globalSearchDropdown');
      const resultsEl = document.getElementById('globalSearchResults');
      if (!dropdown || !resultsEl) return;

      const q = (query || '').trim().toLowerCase();
      if (!q) {
        dropdown.classList.add('hidden');
        return;
      }

      const matches = [];
      appState.fleets.forEach((f) => {
        if (`${f.code} ${f.vehicleName} ${f.driver} ${f.region}`.toLowerCase().includes(q)) {
          matches.push({ entity: 'fleets', id: f.id, title: `${f.code} — ${f.vehicleName}`, sub: `Performa ${f.performance}% • ${formatCurrency(f.revenue)}`, route: 'analytics-finance', badge: 'Fleet' });
        }
      });
      appState.vehicles.forEach((v) => {
        if (`${v.plate} ${v.model} ${v.type}`.toLowerCase().includes(q)) {
          matches.push({ entity: 'vehicles', id: v.id, title: `${v.model} (${v.plate})`, sub: `${v.type} • ${v.status}`, route: 'vehicles', badge: 'Vehicle' });
        }
      });
      appState.trips.forEach((t) => {
        if (`${t.route} ${t.driver} ${t.fleetCode}`.toLowerCase().includes(q)) {
          matches.push({ entity: 'trips', id: t.id, title: t.route, sub: `${t.driver} • ${t.status}`, route: 'trips', badge: 'Trip' });
        }
      });
      appState.maintenance.forEach((m) => {
        if (`${m.workOrder} ${m.vehicle} ${m.service}`.toLowerCase().includes(q)) {
          matches.push({ entity: 'maintenance', id: m.id, title: `${m.workOrder} — ${m.vehicle}`, sub: `${m.service} • ${formatCurrency(m.cost)}`, route: 'maintenance', badge: 'Maintenance' });
        }
      });

      if (!matches.length) {
        resultsEl.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">Tidak ditemukan hasil untuk "${escapeHtml(query)}"</div>`;
      } else {
        resultsEl.innerHTML = matches.slice(0, 7).map((m) => `
          <button type="button" onclick="jumpToSearchResult('${m.route}', '${m.entity}', '${escapeHtml(m.id)}')"
            class="w-full px-3.5 py-2.5 text-left hover:bg-brand-50/70 flex items-center justify-between gap-2 transition">
            <div class="min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(m.title)}</p>
              <p class="text-[11px] text-slate-500 truncate">${escapeHtml(m.sub)}</p>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">${m.badge}</span>
          </button>
        `).join('');
      }
      dropdown.classList.remove('hidden');
    }

    function jumpToSearchResult(route, entity, id) {
      closeAllDropdowns();
      const inp = document.getElementById('globalSearchInput');
      if (inp) inp.value = '';
      navigateTo(route);
      setTimeout(() => openDetailDrawer(entity, id), 120);
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {
          showToast('Mode layar penuh dibatasi oleh browser saat ini.', 'info');
        });
      } else {
        document.exitFullscreen?.();
      }
    }

    function toggleWidgetVisibility(section, isVisible) {
      widgetVisibility[section] = isVisible;
      renderCurrentRoute();
    }

    function handleGlobalPeriodChange(val) {
      globalPeriod = val;
      renderCurrentRoute();
      showToast(`Periode data diperbarui ke tampilan "${val.toUpperCase()}".`, 'info');
    }

    function handleDateRangeChange() {
      const start = document.getElementById('dateRangeStart')?.value;
      const end = document.getElementById('dateRangeEnd')?.value;
      if (start && end && start > end) {
        showToast('Tanggal mulai tidak boleh melebihi tanggal akhir.', 'warning');
        return;
      }
      renderCurrentRoute();
    }

    function applyCrossFilter(type, value, label) {
      activeCrossFilter = { type, value, label };
      const btn = document.getElementById('clearCrossFilterBtn');
      const lbl = document.getElementById('crossFilterLabel');
      if (btn && lbl) {
        lbl.textContent = label;
        btn.classList.remove('hidden');
        btn.classList.add('inline-flex');
      }
      tableState.fleets.page = 1;
      if (currentRoute === 'analytics-finance') {
        renderFleetsTableOnly();
      }
      showToast(`Filter silang aktif: ${label}`, 'info');
    }

    function clearCrossFilter() {
      activeCrossFilter = null;
      const btn = document.getElementById('clearCrossFilterBtn');
      if (btn) {
        btn.classList.add('hidden');
        btn.classList.remove('inline-flex');
      }
      renderCurrentRoute();
    }

    /* =========================================================================
       7. ROUTER & SIDEBAR ACTIVE SYNC
       ========================================================================= */
    const ROUTE_META = {
      dashboard: { title: 'Dashboard', breadcrumb: 'Overview' },
      'analytics-finance': { title: 'Finance', breadcrumb: 'Analytics' },
      'analytics-vehicles': { title: 'Vehicles Analytics', breadcrumb: 'Analytics' },
      'analytics-trips': { title: 'Trips Analytics', breadcrumb: 'Analytics' },
      vehicles: { title: 'Vehicles', breadcrumb: 'Fleet Assets' },
      trips: { title: 'Trips', breadcrumb: 'Dispatch & Routes' },
      maintenance: { title: 'Maintenance', breadcrumb: 'Service Orders' },
      settings: { title: 'Settings', breadcrumb: 'Workspace' },
    };

    function navigateTo(route) {
      if (!ROUTE_META[route]) route = 'analytics-finance';
      currentRoute = route;
      closeMobileSidebar();
      closeAllDropdowns();

      // Update Toolbar Title & Breadcrumb
      const meta = ROUTE_META[route];
      const titleEl = document.getElementById('pageTitle');
      const crumbEl = document.getElementById('pageBreadcrumb');
      if (titleEl) titleEl.textContent = meta.title;
      if (crumbEl) crumbEl.innerHTML = `<span>/</span><span>${escapeHtml(meta.breadcrumb)}</span>`;

      // Update Active Sidebar States
      document.querySelectorAll('.nav-item-btn').forEach((btn) => {
        const r = btn.getAttribute('data-route');
        if (!r) return;
        const active = r === route;
        btn.classList.toggle('bg-brand-50', active);
        btn.classList.toggle('text-brand-700', active);
        btn.classList.toggle('font-semibold', active);
        btn.classList.toggle('text-slate-600', !active);
      });

      const isAnalyticsRoute = route.startsWith('analytics-');
      const analyticsBtn = document.getElementById('analyticsAccordionBtn');
      if (analyticsBtn) {
        analyticsBtn.classList.toggle('text-brand-600', isAnalyticsRoute);
        analyticsBtn.classList.toggle('font-semibold', isAnalyticsRoute);
        analyticsBtn.classList.toggle('text-slate-600', !isAnalyticsRoute);
        analyticsBtn.classList.toggle('font-medium', !isAnalyticsRoute);
      }
      if (isAnalyticsRoute && !analyticsExpanded) {
        toggleAnalyticsAccordion();
      }

      document.querySelectorAll('.subnav-item-btn').forEach((btn) => {
        const active = btn.getAttribute('data-route') === route;
        btn.classList.toggle('bg-brand-50', active);
        btn.classList.toggle('text-brand-700', active);
        btn.classList.toggle('font-semibold', active);
        btn.classList.toggle('text-slate-500', !active);
        btn.classList.toggle('font-medium', !active);
      });

      const mainScroll = document.getElementById('mainScrollContainer');
      if (mainScroll) mainScroll.scrollTo({ top: 0, behavior: 'smooth' });

      renderCurrentRoute();
    }

    function renderCurrentRoute() {
      destroyAllCharts();
      const container = document.getElementById('viewContainer');
      if (!container) return;

      switch (currentRoute) {
        case 'analytics-finance':
          renderAnalyticsFinanceView(container);
          break;
        case 'dashboard':
          renderDashboardView(container);
          break;
        case 'analytics-vehicles':
          renderAnalyticsVehiclesView(container);
          break;
        case 'analytics-trips':
          renderAnalyticsTripsView(container);
          break;
        case 'vehicles':
          renderVehiclesView(container);
          break;
        case 'trips':
          renderTripsView(container);
          break;
        case 'maintenance':
          renderMaintenanceView(container);
          break;
        case 'settings':
          renderSettingsView(container);
          break;
        default:
          renderAnalyticsFinanceView(container);
      }

      refreshIcons();
    }

    /* =========================================================================
       8. VIEW 1 (DEFAULT): ANALYTICS -> FINANCE (1:1 VISUAL CLONE OF SCREENSHOT)
       ========================================================================= */
    function renderAnalyticsFinanceView(container) {
      const m = computeLiveMetrics();

      container.innerHTML = `
        <!-- ROW 1: 4 KPI STAT CARDS (EXACT 1:1 CLONE) -->
        ${widgetVisibility.kpi ? `
        <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-stagger">
          <div class="saas-card saas-card-interactive px-5 py-4 flex items-center justify-between">
            <div>
              <p id="kpiExpenses" class="font-display font-bold text-[22px] text-slate-900 leading-tight">${formatCurrency(m.totalExpenses, true)}</p>
              <p class="text-xs text-slate-500 mt-1 font-medium">Total Expenses</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <i data-lucide="dollar-sign" class="w-4 h-4"></i>
            </div>
          </div>

          <div class="saas-card saas-card-interactive px-5 py-4 flex items-center justify-between">
            <div>
              <p id="kpiProfit" class="font-display font-bold text-[22px] text-slate-900 leading-tight">${formatCurrency(m.totalProfit, true)}</p>
              <p class="text-xs text-slate-500 mt-1 font-medium">Profit</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <i data-lucide="trending-up" class="w-4 h-4"></i>
            </div>
          </div>

          <div class="saas-card saas-card-interactive px-5 py-4 flex items-center justify-between">
            <div>
              <p id="kpiRevenue" class="font-display font-bold text-[22px] text-slate-900 leading-tight">${formatCurrency(m.totalRevenue, true)}</p>
              <p class="text-xs text-slate-500 mt-1 font-medium">Revenue</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <i data-lucide="briefcase" class="w-4 h-4"></i>
            </div>
          </div>

          <div class="saas-card saas-card-interactive px-5 py-4 flex items-center justify-between">
            <div>
              <p id="kpiLabour" class="font-display font-bold text-[22px] text-slate-900 leading-tight">${Math.round(m.labourHours / 1000)}K</p>
              <p class="text-xs text-slate-500 mt-1 font-medium">Labour Hours</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <i data-lucide="clock-3" class="w-4 h-4"></i>
            </div>
          </div>
        </section>
        ` : ''}

        <!-- ROW 2: REVENUE AREA CHART (8 COLS) + EXPENSES DONUT CHART (4 COLS) -->
        ${widgetVisibility.charts ? `
        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-stagger" style="animation-delay: 60ms;">
          <!-- Revenue Chart Card -->
          <div class="saas-card xl:col-span-8 p-5 flex flex-col">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 class="font-display font-bold text-[15px] text-slate-900">Revenue</h2>
              <div class="inline-flex items-center bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 text-[11px] font-bold">
                ${['DAY', 'MONTH', 'YEAR'].map((tf) => `
                  <button type="button" onclick="switchRevenueTimeframe('${tf}')"
                    class="px-2.5 py-1 rounded-md transition ${revenueTimeframe === tf ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}">
                    ${tf}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Sub-metrics & Interactive Series Legend -->
            <div class="flex flex-wrap items-end justify-between gap-4 py-4">
              <div class="flex flex-wrap items-center gap-6 sm:gap-8">
                <div>
                  <p class="text-[11px] text-slate-400 font-medium">Average Revenue</p>
                  <div class="flex items-baseline gap-1.5 mt-0.5">
                    <span class="font-display font-bold text-lg text-slate-900">${formatCurrency(m.totalRevenue, true)}</span>
                    <span class="text-[11px] font-semibold text-brand-600">↑ 0,5%</span>
                  </div>
                </div>
                <div>
                  <p class="text-[11px] text-slate-400 font-medium">Average Income</p>
                  <div class="flex items-baseline gap-1.5 mt-0.5">
                    <span class="font-display font-bold text-lg text-slate-900">$500K</span>
                    <span class="text-[11px] font-semibold text-brand-600">↑ 0,5%</span>
                  </div>
                </div>
                <div>
                  <p class="text-[11px] text-slate-400 font-medium">Average Outcome</p>
                  <div class="flex items-baseline gap-1.5 mt-0.5">
                    <span class="font-display font-bold text-lg text-slate-900">$378K</span>
                    <span class="text-[11px] font-semibold text-accent-500">↓ 0,5%</span>
                  </div>
                </div>
              </div>

              <!-- Clickable Chart Series Legend -->
              <div class="flex items-center gap-4 text-[11px] font-semibold">
                <button type="button" id="legendRev0" onclick="toggleChartDataset('financeRevenueChart', 0, 'legendRev0')"
                  class="flex flex-col items-start gap-1 text-slate-700 hover:opacity-80 transition cursor-pointer">
                  <span>Income</span>
                  <span class="w-8 h-1 rounded-full bg-brand-600 block"></span>
                </button>
                <button type="button" id="legendRev1" onclick="toggleChartDataset('financeRevenueChart', 1, 'legendRev1')"
                  class="flex flex-col items-start gap-1 text-slate-400 hover:opacity-80 transition cursor-pointer">
                  <span>Last year income</span>
                  <span class="w-8 h-1 rounded-full bg-slate-300 block"></span>
                </button>
              </div>
            </div>

            <!-- Canvas Wrapper -->
            <div class="relative h-[235px] w-full">
              <canvas id="financeRevenueChart"></canvas>
            </div>
          </div>

          <!-- Expenses Donut Chart Card -->
          <div class="saas-card xl:col-span-4 p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 class="font-display font-bold text-[15px] text-slate-900">Expenses</h2>
              <button aria-label="Unduh laporan pengeluaran CSV" type="button" onclick="exportExpensesCsv()" data-tooltip="Unduh CSV"
                class="w-7 h-7 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 flex items-center justify-center transition">
                <i data-lucide="download" class="w-4 h-4"></i>
              </button>
            </div>

            <div class="flex-1 flex flex-col sm:flex-row xl:flex-row items-center justify-between gap-4 py-4">
              <!-- Donut Canvas with Center Label -->
              <div class="relative w-44 h-44 shrink-0 mx-auto">
                <canvas id="financeExpensesChart"></canvas>
                <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span class="font-display font-extrabold text-[22px] text-slate-900 leading-none">${formatCurrency(m.totalExpenses, true)}</span>
                  <span class="text-[11px] text-slate-400 font-medium mt-1">Total Expenses</span>
                </div>
              </div>

              <!-- Vertical Interactive Legend matching reference 1:1 -->
              <div class="flex-1 w-full space-y-3 pl-1">
                ${m.expenseBreakdown.map((item, idx) => `
                  <button type="button" id="expLegend_${idx}" onclick="toggleDonutSlice('financeExpensesChart', ${idx}, 'expLegend_${idx}', '${escapeHtml(item.label)}')"
                    class="w-full flex items-start gap-2.5 text-left p-1.5 rounded-lg hover:bg-slate-50 transition group">
                    <span class="w-1 h-8 rounded-full shrink-0 mt-0.5" style="background:${item.color};"></span>
                    <div class="leading-tight">
                      <p class="text-xs font-semibold text-slate-700 group-hover:text-brand-700">${escapeHtml(item.label)}</p>
                      <p class="text-xs font-medium text-slate-400 mt-0.5">${formatCurrency(item.value)}</p>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </section>
        ` : ''}

        <!-- ROW 3: FLEETS PERFORMANCE INTERACTIVE TABLE (8 COLS) + CO2 EMISSION BAR CHART (4 COLS) -->
        ${widgetVisibility.bottom ? `
        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-stagger" style="animation-delay: 120ms;">
          <!-- Fleets Performance Table Card -->
          <div class="saas-card xl:col-span-8 p-5 flex flex-col">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div class="flex items-center gap-2.5">
                <h2 class="font-display font-bold text-[15px] text-slate-900">Fleets Performance</h2>
                <span class="text-[11px] font-semibold bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">${appState.fleets.length} Unit</span>
              </div>

              <!-- Compact Controls matching screenshot right icons + Full Interactive CRUD -->
              <div class="flex flex-wrap items-center gap-2">
                <div class="relative">
                  <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                  <input type="text" value="${escapeHtml(tableState.fleets.search)}"
                    oninput="updateTableSearch('fleets', this.value)"
                    placeholder="Cari #WO / Armada..."
                    class="w-40 sm:w-44 h-8 pl-8 pr-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition" />
                </div>

                <select onchange="updateTableFilter('fleets', this.value)"
                  class="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:border-brand-500 cursor-pointer">
                  <option value="ALL" ${tableState.fleets.filter === 'ALL' ? 'selected' : ''}>Semua Status</option>
                  <option value="Optimal" ${tableState.fleets.filter === 'Optimal' ? 'selected' : ''}>Optimal (≥70%)</option>
                  <option value="Perlu Pantauan" ${tableState.fleets.filter === 'Perlu Pantauan' ? 'selected' : ''}>Pantauan (45-69%)</option>
                  <option value="Kritis" ${tableState.fleets.filter === 'Kritis' ? 'selected' : ''}>Kritis (<45%)</option>
                </select>

                <button aria-label="Urutkan armada berdasarkan performa" type="button" onclick="toggleTableSort('fleets', 'performance')" data-tooltip="Urutkan Performa"
                  class="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition">
                  <i data-lucide="arrow-up-down" class="w-3.5 h-3.5"></i>
                </button>

                <button type="button" onclick="openCrudModal('fleets', 'create')"
                  class="h-8 px-3 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                  <span>Tambah</span>
                </button>
              </div>
            </div>

            <!-- Dynamic Table Wrapper -->
            <div id="fleetsTableMount" class="mt-2"></div>
          </div>

          <!-- CO2 Emission Horizontal Bar Chart Card -->
          <div class="saas-card xl:col-span-4 p-5 flex flex-col">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 class="font-display font-bold text-[15px] text-slate-900">Co2 Emission</h2>
              <div class="inline-flex items-center bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 text-[11px] font-bold">
                ${['DAY', 'MONTH', 'YEAR'].map((tf) => `
                  <button type="button" onclick="switchCo2Timeframe('${tf}')"
                    class="px-2 py-1 rounded-md transition ${co2Timeframe === tf ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}">
                    ${tf}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="pt-3 pb-2">
              <p class="text-[11px] text-slate-400 font-medium">Average Emission</p>
              <div class="flex items-baseline gap-2 mt-0.5">
                <span class="font-display font-bold text-lg text-slate-900">${formatNumber(m.avgCo2)}T</span>
                <span class="text-[11px] font-semibold text-accent-500">↓ 0,5%</span>
              </div>
            </div>

            <div class="relative flex-1 min-h-[250px] w-full">
              <canvas id="financeCo2Chart"></canvas>
            </div>
          </div>
        </section>
        ` : ''}
      `;

      // Animate KPIs smoothly
      if (widgetVisibility.kpi) {
        animateCountUp(document.getElementById('kpiExpenses'), Math.round(m.totalExpenses / 1000), '$', 'K', 520);
        animateCountUp(document.getElementById('kpiProfit'), Math.round(m.totalProfit / 1000), '$', 'K', 580);
        animateCountUp(document.getElementById('kpiRevenue'), Math.round(m.totalRevenue / 1000), '$', 'K', 620);
        animateCountUp(document.getElementById('kpiLabour'), Math.round(m.labourHours / 1000), '', 'K', 660);
      }

      if (widgetVisibility.charts) {
        initFinanceRevenueChart(m);
        initFinanceExpensesChart(m);
      }
      if (widgetVisibility.bottom) {
        renderFleetsTableOnly();
        initFinanceCo2Chart();
      }
    }

    function initFinanceRevenueChart(metrics) {
      const canvas = document.getElementById('financeRevenueChart');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const gradient = ctx.createLinearGradient(0, 0, 0, 230);
      gradient.addColorStop(0, 'rgba(79, 70, 229, 0.24)');
      gradient.addColorStop(0.65, 'rgba(79, 70, 229, 0.06)');
      gradient.addColorStop(1, 'rgba(79, 70, 229, 0.0)');

      const liveBoost = Math.round((metrics.totalRevenue - 100000) * 0.25);

      const datasetsByTf = {
        DAY: {
          labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
          curr: [38000, 62000, 54000, 81000, 76000, 94000, 88000, Math.max(45000, 102000 + liveBoost)],
          prev: [34000, 49000, 58000, 64000, 68000, 74000, 71000, 82000],
        },
        MONTH: {
          labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
          curr: [72000, 98000, 64000, 92000, 84000, 112000, 79000, Math.max(55000, 108000 + liveBoost)],
          prev: [60000, 76000, 71000, 79000, 74000, 88000, 82000, 91000],
        },
        YEAR: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          curr: [78000, 118000, 52000, 96000, 92000, 80000, 64000, 102000, 126000, 38000, 74000, Math.max(48000, 106000 + liveBoost)],
          prev: [68000, 88000, 76000, 72000, 84000, 95000, 82000, 74000, 91000, 78000, 84000, 92000],
        },
      };

      const ds = datasetsByTf[revenueTimeframe] || datasetsByTf.YEAR;

      safeCreateChart('financeRevenueChart', {
        type: 'line',
        data: {
          labels: ds.labels,
          datasets: [
            {
              label: 'Income',
              data: ds.curr,
              borderColor: '#4F46E5',
              backgroundColor: gradient,
              borderWidth: 2.3,
              fill: true,
              tension: 0.44,
              pointRadius: 0,
              pointHoverRadius: 6,
              pointHoverBackgroundColor: '#4F46E5',
              pointHoverBorderColor: '#FFFFFF',
              pointHoverBorderWidth: 3,
            },
            {
              label: 'Last year income',
              data: ds.prev,
              borderColor: '#CBD5E1',
              backgroundColor: 'transparent',
              borderWidth: 1.8,
              fill: false,
              tension: 0.44,
              pointRadius: 0,
              pointHoverRadius: 5,
              pointHoverBackgroundColor: '#94A3B8',
              pointHoverBorderColor: '#FFFFFF',
              pointHoverBorderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          onClick: (_evt, elements) => {
            if (elements && elements.length > 0) {
              const idx = elements[0].index;
              const label = ds.labels[idx];
              const val = ds.curr[idx];
              showToast(`Periode ${label}: Pendapatan terverifikasi ${formatCurrency(val)}`, 'info');
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#FFFFFF',
              titleColor: '#64748B',
              bodyColor: '#0F172A',
              borderColor: '#E2E8F0',
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10,
              displayColors: true,
              boxPadding: 5,
              titleFont: { size: 11, weight: '600' },
              bodyFont: { size: 12, weight: '700' },
              callbacks: {
                label: (ctxItem) => {
                  const val = ctxItem.parsed.y;
                  const growth = ctxItem.datasetIndex === 0 ? ' (+1,5%)' : '';
                  return ` ${ctxItem.dataset.label}: ${formatCurrency(val)}${growth}`;
                },
              },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#94A3B8', font: { size: 11 } },
            },
            y: {
              min: 20000,
              max: 140000,
              grid: { color: '#F1F5F9', drawTicks: false },
              border: { display: false, dash: [4, 4] },
              ticks: {
                stepSize: 20000,
                color: '#94A3B8',
                font: { size: 10 },
                padding: 8,
                callback: (v) => '$' + v.toLocaleString('de-DE'),
              },
            },
          },
        },
      });
    }

    function initFinanceExpensesChart(metrics) {
      const items = metrics.expenseBreakdown;
      const total = items.reduce((s, i) => s + i.value, 0) || 1;

      safeCreateChart('financeExpensesChart', {
        type: 'doughnut',
        data: {
          labels: items.map((i) => i.label),
          datasets: [{
            data: items.map((i) => i.value),
            backgroundColor: items.map((i) => i.color),
            borderWidth: 3,
            borderColor: '#FFFFFF',
            hoverOffset: 6,
            borderRadius: 6,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '80%',
          onClick: (_evt, elements) => {
            if (elements && elements.length > 0) {
              const idx = elements[0].index;
              const cat = items[idx];
              const pct = ((cat.value / total) * 100).toFixed(1);
              showToast(`Kategori ${cat.label}: ${formatCurrency(cat.value)} (${pct}% dari total)`, 'info');
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0F172A',
              titleColor: '#CBD5E1',
              bodyColor: '#FFFFFF',
              padding: 10,
              cornerRadius: 8,
              callbacks: {
                label: (ctxItem) => {
                  const v = ctxItem.parsed;
                  const pct = ((v / total) * 100).toFixed(1);
                  return ` ${formatCurrency(v)} (${pct}%)`;
                },
              },
            },
          },
        },
      });
    }

    function initFinanceCo2Chart() {
      const dataByTf = {
        DAY: {
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          values: [4800, 6200, 5900, 7100, 6800, 5200, 4400],
        },
        MONTH: {
          labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
          values: [5400, 7900, 6900, 5800, 7400, 6300, 8800, 6600],
        },
        YEAR: {
          labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Nov'],
          values: [5100, 8400, 7800, 5200, 7500, 6400, 9400, 7000],
        },
      };
      const ds = dataByTf[co2Timeframe] || dataByTf.YEAR;

      safeCreateChart('financeCo2Chart', {
        type: 'bar',
        data: {
          labels: ds.labels,
          datasets: [{
            label: 'CO2 Emission (Ton)',
            data: ds.values,
            backgroundColor: (ctxItem) => {
              const val = ctxItem.raw || 0;
              return val >= 8500 ? '#F59E0B' : '#4F46E5';
            },
            hoverBackgroundColor: '#3730A3',
            borderRadius: 4,
            barThickness: 10,
          }],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          onClick: (_evt, elements) => {
            if (elements && elements.length > 0) {
              const idx = elements[0].index;
              const val = ds.values[idx];
              const tier = val >= 8000 ? 'Kritis' : (val >= 6500 ? 'Perlu Pantauan' : 'Optimal');
              applyCrossFilter('status', tier, `Emisi ${ds.labels[idx]} → Status ${tier}`);
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0F172A',
              padding: 10,
              cornerRadius: 8,
              callbacks: {
                label: (ctxItem) => ` Emisi: ${formatNumber(ctxItem.parsed.x)} Ton CO2`,
              },
            },
          },
          scales: {
            x: {
              min: 0,
              max: 10000,
              grid: { color: '#F1F5F9' },
              border: { display: false },
              ticks: { stepSize: 2000, color: '#94A3B8', font: { size: 10 } },
            },
            y: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#64748B', font: { size: 11, weight: '500' } },
            },
          },
        },
      });
    }

    function switchRevenueTimeframe(tf) {
      revenueTimeframe = tf;
      renderCurrentRoute();
    }

    function switchCo2Timeframe(tf) {
      co2Timeframe = tf;
      renderCurrentRoute();
    }

    function toggleChartDataset(chartId, datasetIndex, btnId) {
      const chart = window.chartInstances[chartId];
      if (!chart) return;
      const visible = chart.isDatasetVisible(datasetIndex);
      chart.setDatasetVisibility(datasetIndex, !visible);
      chart.update();
      const btn = document.getElementById(btnId);
      if (btn) btn.classList.toggle('opacity-35', visible);
    }

    function toggleDonutSlice(chartId, sliceIndex, btnId, label) {
      const chart = window.chartInstances[chartId];
      if (!chart) return;
      chart.toggleDataVisibility(sliceIndex);
      chart.update();
      const btn = document.getElementById(btnId);
      if (btn) btn.classList.toggle('opacity-40');
      showToast(`Visibilitas seri "${label}" diubah.`, 'info');
    }

    function exportExpensesCsv() {
      const m = computeLiveMetrics();
      const rows = [['Category', 'Amount (USD)'], ...m.expenseBreakdown.map((i) => [i.label, i.value])];
      const csv = rows.map((r) => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'heroes-fleet-expenses.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Laporan Expenses berhasil diekspor ke CSV.', 'success');
    }

    /* =========================================================================
       9. FLEETS PERFORMANCE INTERACTIVE TABLE ENGINE (USED IN FINANCE & DASHBOARD)
       ========================================================================= */
    function getProcessedTableData(entity) {
      const st = tableState[entity];
      let list = [...appState[entity]];

      // Apply Cross-Filter on fleets
      if (entity === 'fleets' && activeCrossFilter && activeCrossFilter.type === 'status') {
        list = list.filter((item) => item.status === activeCrossFilter.value);
      }

      // Status / Category Filter
      if (st.filter && st.filter !== 'ALL') {
        list = list.filter((item) => item.status === st.filter || item.priority === st.filter || item.type === st.filter);
      }

      // Search Filter
      if (st.search && st.search.trim()) {
        const q = st.search.trim().toLowerCase();
        list = list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
      }

      // Sort
      list.sort((a, b) => {
        const valA = a[st.sortKey];
        const valB = b[st.sortKey];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return st.sortDir === 'asc' ? valA - valB : valB - valA;
        }
        return st.sortDir === 'asc'
          ? String(valA || '').localeCompare(String(valB || ''))
          : String(valB || '').localeCompare(String(valA || ''));
      });

      const totalItems = list.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / st.perPage));
      if (st.page > totalPages) st.page = totalPages;
      const startIdx = (st.page - 1) * st.perPage;
      const pageItems = list.slice(startIdx, startIdx + st.perPage);

      return { list, pageItems, totalItems, totalPages, startIdx };
    }

    function renderPaginationBar(entity, totalItems, totalPages, startIdx, shownCount) {
      const st = tableState[entity];
      const from = totalItems === 0 ? 0 : startIdx + 1;
      const to = startIdx + shownCount;

      return `
        <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div class="flex items-center gap-2">
            <span>Menampilkan <strong class="text-slate-700">${from}–${to}</strong> dari <strong class="text-slate-700">${totalItems}</strong> data</span>
            <select onchange="updateTablePerPage('${entity}', this.value)" class="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-[11px] text-slate-600 focus:outline-none">
              ${[5, 8, 15].map((n) => `<option value="${n}" ${st.perPage === n ? 'selected' : ''}>${n}/hal</option>`).join('')}
            </select>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" onclick="changeTablePage('${entity}', ${st.page - 1})" ${st.page <= 1 ? 'disabled' : ''}
              class="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-[11px] font-medium transition">Prev</button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => `
              <button type="button" onclick="changeTablePage('${entity}', ${p})"
                class="w-7 h-7 rounded-md text-[11px] font-semibold transition ${p === st.page ? 'bg-brand-600 text-white' : 'border border-slate-200 hover:bg-slate-50 text-slate-600'}">${p}</button>
            `).join('')}
            <button type="button" onclick="changeTablePage('${entity}', ${st.page + 1})" ${st.page >= totalPages ? 'disabled' : ''}
              class="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-[11px] font-medium transition">Next</button>
          </div>
        </div>
      `;
    }

    function renderBulkActionBar(entity) {
      const count = tableState[entity].selected.length;
      if (!count) return '';
      return `
        <div class="mb-2.5 px-3.5 py-2 rounded-lg bg-brand-50 border border-brand-200 flex flex-wrap items-center justify-between gap-2 animate-fade">
          <span class="text-xs font-semibold text-brand-800">${count} baris terpilih</span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="bulkCycleStatus('${entity}')" class="px-2.5 py-1 rounded-md bg-white border border-brand-200 text-brand-700 hover:bg-brand-100 text-[11px] font-semibold transition">
              Ubah Status Masal
            </button>
            <button type="button" onclick="confirmBulkDelete('${entity}')" class="px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-semibold transition">
              Hapus Terpilih (${count})
            </button>
          </div>
        </div>
      `;
    }

    function renderSortIndicator(entity, key) {
      const st = tableState[entity];
      if (st.sortKey !== key) return '<span class="text-slate-300 ml-1">↕</span>';
      return st.sortDir === 'asc'
        ? '<span class="text-brand-600 ml-1">↑</span>'
        : '<span class="text-brand-600 ml-1">↓</span>';
    }

    function renderEmptyTableState(entity) {
      return `
        <div class="py-10 px-4 text-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50 my-2">
          <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center mx-auto mb-2.5">
            <i data-lucide="search-x" class="w-5 h-5"></i>
          </div>
          <p class="text-xs font-bold text-slate-700">Tidak ada data yang cocok</p>
          <p class="text-[11px] text-slate-400 mt-0.5">Coba ubah kata kunci pencarian atau reset filter aktif.</p>
          <button type="button" onclick="resetTableFilters('${entity}')"
            class="mt-3 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-400 text-brand-600 text-xs font-semibold transition">
            Reset Filter
          </button>
        </div>
      `;
    }

    function renderFleetsTableOnly() {
      const mount = document.getElementById('fleetsTableMount');
      if (!mount) return;
      const st = tableState.fleets;
      const { pageItems, totalItems, totalPages, startIdx } = getProcessedTableData('fleets');
      const allPageSelected = pageItems.length > 0 && pageItems.every((i) => st.selected.includes(i.id));

      if (!pageItems.length) {
        mount.innerHTML = renderBulkActionBar('fleets') + renderEmptyTableState('fleets');
        refreshIcons();
        return;
      }

      mount.innerHTML = `
        ${renderBulkActionBar('fleets')}
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr class="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th class="py-2.5 pl-1 pr-2 w-8">
                  <input type="checkbox" class="custom-checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAll('fleets', this.checked)" />
                </th>
                <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700" onclick="toggleTableSort('fleets', 'code')">
                  FLEET ${renderSortIndicator('fleets', 'code')}
                </th>
                <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700" onclick="toggleTableSort('fleets', 'performance')">
                  PERFORMANCE RATE ${renderSortIndicator('fleets', 'performance')}
                </th>
                <th class="py-2.5 px-2 text-right cursor-pointer hover:text-slate-700" onclick="toggleTableSort('fleets', 'revenue')">
                  REVENUE ${renderSortIndicator('fleets', 'revenue')}
                </th>
                <th class="py-2.5 pl-2 pr-1 text-right w-24">AKSI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100/80 text-xs">
              ${pageItems.map((item, idx) => {
                const rank = startIdx + idx + 1;
                const perf = getPerformanceColor(item.performance);
                const checked = st.selected.includes(item.id);
                return `
                  <tr class="hover:bg-brand-50/35 transition group">
                    <td class="py-3 pl-1 pr-2">
                      <input type="checkbox" class="custom-checkbox" ${checked ? 'checked' : ''} onchange="toggleSelectRow('fleets', '${escapeHtml(item.id)}', this.checked)" />
                    </td>
                    <td class="py-3 px-2 cursor-pointer" onclick="openDetailDrawer('fleets', '${escapeHtml(item.id)}')">
                      <div class="flex items-center gap-3">
                        <span class="w-6 h-6 rounded-md bg-slate-100 text-slate-600 font-bold text-[11px] flex items-center justify-center shrink-0">${rank}</span>
                        <img src="${escapeHtml(item.image || VEHICLE_FALLBACK)}" alt="${escapeHtml(item.vehicleName)}"
                          onerror="this.onerror=null;this.src=VEHICLE_FALLBACK;"
                          class="w-8 h-8 rounded-lg object-cover border border-slate-200 hidden sm:block shrink-0" />
                        <div class="min-w-0">
                          <p class="font-bold text-slate-800 group-hover:text-brand-700 transition">${escapeHtml(item.code)}</p>
                          <p class="text-[11px] text-slate-400 truncate max-w-[160px]">${escapeHtml(item.vehicleName)}</p>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-2">
                      <div class="flex items-center gap-3">
                        <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden max-w-[170px]">
                          <div class="h-full rounded-full transition-all duration-500" style="width:${Math.min(100, Math.max(0, item.performance))}%; background:${perf.bar};"></div>
                        </div>
                        <span class="font-bold text-slate-700 w-9 text-right">${item.performance}%</span>
                      </div>
                    </td>
                    <td class="py-3 px-2 text-right font-bold text-slate-800 whitespace-nowrap">
                      <span>${formatCurrency(item.revenue)}</span>
                      <span class="ml-1 text-[11px] ${item.trend === 'up' ? 'text-brand-600' : 'text-accent-500'}">${item.trend === 'up' ? '↑' : '↓'}</span>
                    </td>
                    <td class="py-3 pl-2 pr-1 text-right whitespace-nowrap">
                      <div class="inline-flex items-center gap-1">
                        <button type="button" onclick="openDetailDrawer('fleets', '${escapeHtml(item.id)}')" title="Detail"
                          class="w-7 h-7 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 flex items-center justify-center transition">
                          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                        </button>
                        <button type="button" onclick="openCrudModal('fleets', 'edit', '${escapeHtml(item.id)}')" title="Edit"
                          class="w-7 h-7 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 flex items-center justify-center transition">
                          <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                        </button>
                        <button type="button" onclick="confirmDeleteRow('fleets', '${escapeHtml(item.id)}', '${escapeHtml(item.code)}')" title="Hapus"
                          class="w-7 h-7 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition">
                          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar('fleets', totalItems, totalPages, startIdx, pageItems.length)}
      `;
      refreshIcons();
    }

    /* =========================================================================
       10. VIEW 2: EXECUTIVE DASHBOARD OVERVIEW
       ========================================================================= */
    function renderDashboardView(container) {
      const m = computeLiveMetrics();
      const activeVehicles = appState.vehicles.filter((v) => v.status === 'Active').length;
      const activeTrips = appState.trips.filter((t) => t.status === 'In Transit' || t.status === 'Scheduled').length;
      const openMaint = appState.maintenance.filter((x) => x.status !== 'Completed').length;

      container.innerHTML = `
        <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-stagger">
          <div class="saas-card saas-card-interactive p-5 flex items-center justify-between cursor-pointer" onclick="navigateTo('vehicles')">
            <div>
              <p class="font-display font-bold text-2xl text-slate-900">${activeVehicles}/${appState.vehicles.length}</p>
              <p class="text-xs text-slate-500 mt-1">Armada Aktif Beroperasi</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center"><i data-lucide="truck" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card saas-card-interactive p-5 flex items-center justify-between cursor-pointer" onclick="navigateTo('trips')">
            <div>
              <p class="font-display font-bold text-2xl text-slate-900">${activeTrips}</p>
              <p class="text-xs text-slate-500 mt-1">Pengiriman Berjalan</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-amber-50 text-accent-600 flex items-center justify-center"><i data-lucide="navigation" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card saas-card-interactive p-5 flex items-center justify-between cursor-pointer" onclick="navigateTo('analytics-finance')">
            <div>
              <p class="font-display font-bold text-2xl text-slate-900">${m.avgPerformance}%</p>
              <p class="text-xs text-slate-500 mt-1">Rata-rata Performa Armada</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="gauge" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card saas-card-interactive p-5 flex items-center justify-between cursor-pointer" onclick="navigateTo('maintenance')">
            <div>
              <p class="font-display font-bold text-2xl text-slate-900">${openMaint}</p>
              <p class="text-xs text-slate-500 mt-1">Servis & Work Order Aktif</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center"><i data-lucide="wrench" class="w-5 h-5"></i></div>
          </div>
        </section>

        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-stagger" style="animation-delay: 70ms;">
          <div class="saas-card xl:col-span-8 p-5">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 class="font-display font-bold text-[15px] text-slate-900">Utilisasi & Pendapatan Armada</h2>
                <p class="text-xs text-slate-400">Perbandingan efisiensi operasional seluruh koridor pengiriman</p>
              </div>
              <button type="button" onclick="navigateTo('analytics-finance')" class="text-xs font-semibold text-brand-600 hover:underline">Buka Finance Detail →</button>
            </div>
            <div class="relative h-[240px] mt-4">
              <canvas id="dashOverviewChart"></canvas>
            </div>
          </div>

          <div class="saas-card xl:col-span-4 p-5 flex flex-col">
            <h2 class="font-display font-bold text-[15px] text-slate-900 pb-3 border-b border-slate-100">Status Kesiapan Unit</h2>
            <div class="relative h-[185px] my-3">
              <canvas id="dashStatusDonut"></canvas>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-slate-100">
              <div class="p-2 rounded-lg bg-brand-50/70">
                <p class="font-bold text-brand-700">${appState.vehicles.filter((v) => v.status === 'Active').length}</p>
                <p class="text-[10px] text-slate-500">Active</p>
              </div>
              <div class="p-2 rounded-lg bg-amber-50/70">
                <p class="font-bold text-amber-700">${appState.vehicles.filter((v) => v.status === 'In Service').length}</p>
                <p class="text-[10px] text-slate-500">In Service</p>
              </div>
              <div class="p-2 rounded-lg bg-slate-100">
                <p class="font-bold text-slate-700">${appState.vehicles.filter((v) => v.status === 'Idle').length}</p>
                <p class="text-[10px] text-slate-500">Idle</p>
              </div>
            </div>
          </div>
        </section>

        <section class="saas-card p-5 animate-stagger" style="animation-delay: 120ms;">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 class="font-display font-bold text-[15px] text-slate-900">Ringkasan Performa Armada Live</h2>
            <button type="button" onclick="openCrudModal('fleets', 'create')" class="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5 transition">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Armada
            </button>
          </div>
          <div id="fleetsTableMount" class="mt-2"></div>
        </section>
      `;

      renderFleetsTableOnly();

      safeCreateChart('dashOverviewChart', {
        type: 'bar',
        data: {
          labels: appState.fleets.map((f) => f.code),
          datasets: [
            {
              label: 'Revenue ($)',
              data: appState.fleets.map((f) => f.revenue),
              backgroundColor: '#4F46E5',
              borderRadius: 6,
              barThickness: 22,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (c) => ` Revenue: ${formatCurrency(c.parsed.y)}` } },
          },
          scales: {
            x: { grid: { display: false }, border: { display: false } },
            y: { grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { callback: (v) => formatCurrency(v, true) } },
          },
        },
      });

      safeCreateChart('dashStatusDonut', {
        type: 'doughnut',
        data: {
          labels: ['Active', 'In Service', 'Idle'],
          datasets: [{
            data: [
              appState.vehicles.filter((v) => v.status === 'Active').length,
              appState.vehicles.filter((v) => v.status === 'In Service').length,
              appState.vehicles.filter((v) => v.status === 'Idle').length,
            ],
            backgroundColor: ['#4F46E5', '#F59E0B', '#CBD5E1'],
            borderWidth: 3,
            borderColor: '#FFFFFF',
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '72%',
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
        },
      });
    }

    /* =========================================================================
       11. VIEW 3 & 5: ANALYTICS VEHICLES & VEHICLES MANAGEMENT (FULL CRUD)
       ========================================================================= */
    function renderAnalyticsVehiclesView(container) {
      const avgEff = appState.vehicles.length
        ? Math.round(appState.vehicles.reduce((s, v) => s + Number(v.efficiency || 0), 0) / appState.vehicles.length)
        : 0;
      const totalMileage = appState.vehicles.reduce((s, v) => s + Number(v.mileage || 0), 0);

      container.innerHTML = `
        <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-stagger">
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${appState.vehicles.length} Unit</p><p class="text-xs text-slate-500 mt-1">Total Aset Kendaraan</p></div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center"><i data-lucide="truck" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${avgEff}%</p><p class="text-xs text-slate-500 mt-1">Rata-rata Efisiensi BBM/EV</p></div>
            <div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="zap" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${formatNumber(totalMileage)} km</p><p class="text-xs text-slate-500 mt-1">Akumulasi Odometer Armada</p></div>
            <div class="w-10 h-10 rounded-full bg-amber-50 text-accent-600 flex items-center justify-center"><i data-lucide="milestone" class="w-5 h-5"></i></div>
          </div>
        </section>

        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-stagger" style="animation-delay: 60ms;">
          <div class="saas-card xl:col-span-7 p-5">
            <h2 class="font-display font-bold text-[15px] text-slate-900 pb-3 border-b border-slate-100">Efisiensi Per Kendaraan (%)</h2>
            <div class="relative h-[230px] mt-4"><canvas id="vehicleEffChart"></canvas></div>
          </div>
          <div class="saas-card xl:col-span-5 p-5">
            <h2 class="font-display font-bold text-[15px] text-slate-900 pb-3 border-b border-slate-100">Komposisi Tipe Kendaraan</h2>
            <div class="relative h-[230px] mt-4"><canvas id="vehicleTypeChart"></canvas></div>
          </div>
        </section>

        <section class="saas-card p-5 animate-stagger" style="animation-delay: 110ms;">
          ${buildVehiclesTableCardHeader()}
          <div id="vehiclesTableMount" class="mt-2"></div>
        </section>
      `;

      renderVehiclesTableOnly();

      safeCreateChart('vehicleEffChart', {
        type: 'bar',
        data: {
          labels: appState.vehicles.map((v) => v.plate),
          datasets: [{
            label: 'Efisiensi (%)',
            data: appState.vehicles.map((v) => v.efficiency),
            backgroundColor: appState.vehicles.map((v) => v.efficiency >= 80 ? '#4F46E5' : (v.efficiency >= 65 ? '#F59E0B' : '#EF4444')),
            borderRadius: 6,
            barThickness: 24,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { max: 100, grid: { color: '#F1F5F9' }, border: { display: false } }, x: { grid: { display: false }, border: { display: false } } },
        },
      });

      const typeMap = {};
      appState.vehicles.forEach((v) => { typeMap[v.type] = (typeMap[v.type] || 0) + 1; });
      safeCreateChart('vehicleTypeChart', {
        type: 'doughnut',
        data: {
          labels: Object.keys(typeMap),
          datasets: [{ data: Object.values(typeMap), backgroundColor: ['#4F46E5', '#8B5CF6', '#F59E0B', '#06B6D4'], borderWidth: 3, borderColor: '#FFF' }],
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'right', labels: { font: { size: 11 } } } } },
      });
    }

    function renderVehiclesView(container) {
      container.innerHTML = `
        <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-stagger">
          <div class="saas-card p-4 flex items-center justify-between">
            <div><p class="font-display font-bold text-xl text-slate-900">${appState.vehicles.filter((v) => v.status === 'Active').length}</p><p class="text-xs text-slate-500">Siap Jalan (Active)</p></div>
            <span class="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="check-circle" class="w-4 h-4"></i></span>
          </div>
          <div class="saas-card p-4 flex items-center justify-between">
            <div><p class="font-display font-bold text-xl text-slate-900">${appState.vehicles.filter((v) => v.status === 'In Service').length}</p><p class="text-xs text-slate-500">Dalam Bengkel</p></div>
            <span class="w-9 h-9 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center"><i data-lucide="wrench" class="w-4 h-4"></i></span>
          </div>
          <div class="saas-card p-4 flex items-center justify-between">
            <div><p class="font-display font-bold text-xl text-slate-900">${appState.vehicles.filter((v) => v.status === 'Idle').length}</p><p class="text-xs text-slate-500">Unit Idle / Standby</p></div>
            <span class="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center"><i data-lucide="pause-circle" class="w-4 h-4"></i></span>
          </div>
        </section>

        <section class="saas-card p-5 animate-stagger" style="animation-delay: 60ms;">
          ${buildVehiclesTableCardHeader()}
          <div id="vehiclesTableMount" class="mt-2"></div>
        </section>
      `;
      renderVehiclesTableOnly();
    }

    function buildVehiclesTableCardHeader() {
      return `
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 class="font-display font-bold text-[15px] text-slate-900">Manajemen Aset Kendaraan</h2>
            <p class="text-xs text-slate-400">Klik badge status untuk mengubah kesiapan unit secara instan</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="relative">
              <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              <input type="text" value="${escapeHtml(tableState.vehicles.search)}" oninput="updateTableSearch('vehicles', this.value)"
                placeholder="Cari plat / model..." class="w-44 h-8 pl-8 pr-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white" />
            </div>
            <select onchange="updateTableFilter('vehicles', this.value)" class="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600">
              <option value="ALL" ${tableState.vehicles.filter === 'ALL' ? 'selected' : ''}>Semua Status</option>
              <option value="Active" ${tableState.vehicles.filter === 'Active' ? 'selected' : ''}>Active</option>
              <option value="In Service" ${tableState.vehicles.filter === 'In Service' ? 'selected' : ''}>In Service</option>
              <option value="Idle" ${tableState.vehicles.filter === 'Idle' ? 'selected' : ''}>Idle</option>
            </select>
            <button type="button" onclick="openCrudModal('vehicles', 'create')"
              class="h-8 px-3 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Unit
            </button>
          </div>
        </div>
      `;
    }

    function renderVehiclesTableOnly() {
      const mount = document.getElementById('vehiclesTableMount');
      if (!mount) return;
      const st = tableState.vehicles;
      const { pageItems, totalItems, totalPages, startIdx } = getProcessedTableData('vehicles');
      const allPageSelected = pageItems.length > 0 && pageItems.every((i) => st.selected.includes(i.id));

      if (!pageItems.length) {
        mount.innerHTML = renderBulkActionBar('vehicles') + renderEmptyTableState('vehicles');
        refreshIcons();
        return;
      }

      mount.innerHTML = `
        ${renderBulkActionBar('vehicles')}
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr class="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th class="py-2.5 pl-1 pr-2 w-8"><input type="checkbox" class="custom-checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAll('vehicles', this.checked)" /></th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('vehicles', 'model')">KENDARAAN ${renderSortIndicator('vehicles', 'model')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('vehicles', 'type')">TIPE & BBM ${renderSortIndicator('vehicles', 'type')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('vehicles', 'mileage')">ODOMETER ${renderSortIndicator('vehicles', 'mileage')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('vehicles', 'efficiency')">EFISIENSI ${renderSortIndicator('vehicles', 'efficiency')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('vehicles', 'status')">STATUS ${renderSortIndicator('vehicles', 'status')}</th>
                <th class="py-2.5 pl-2 pr-1 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${pageItems.map((v) => {
                const perf = getPerformanceColor(v.efficiency);
                return `
                  <tr class="hover:bg-brand-50/35 transition">
                    <td class="py-3 pl-1 pr-2"><input type="checkbox" class="custom-checkbox" ${st.selected.includes(v.id) ? 'checked' : ''} onchange="toggleSelectRow('vehicles', '${escapeHtml(v.id)}', this.checked)" /></td>
                    <td class="py-3 px-2 cursor-pointer" onclick="openDetailDrawer('vehicles', '${escapeHtml(v.id)}')">
                      <div class="flex items-center gap-3">
                        <img src="${escapeHtml(v.image || VEHICLE_FALLBACK)}" alt="${escapeHtml(v.model)}" onerror="this.onerror=null;this.src=VEHICLE_FALLBACK;"
                          class="w-11 h-8 rounded-lg object-cover border border-slate-200 shrink-0" />
                        <div>
                          <p class="font-bold text-slate-800">${escapeHtml(v.model)}</p>
                          <p class="text-[11px] font-mono text-slate-400">${escapeHtml(v.plate)}</p>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-2">
                      <p class="font-medium text-slate-700">${escapeHtml(v.type)}</p>
                      <p class="text-[11px] text-slate-400">${escapeHtml(v.fuelType)}</p>
                    </td>
                    <td class="py-3 px-2 font-semibold text-slate-700">${formatNumber(v.mileage)} km</td>
                    <td class="py-3 px-2">
                      <div class="flex items-center gap-2">
                        <div class="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full" style="width:${v.efficiency}%; background:${perf.bar};"></div></div>
                        <span class="font-bold text-slate-700">${v.efficiency}%</span>
                      </div>
                    </td>
                    <td class="py-3 px-2">
                      <button type="button" onclick="quickCycleStatus('vehicles', '${escapeHtml(v.id)}')" title="Klik untuk ganti status">${getStatusBadge(v.status)}</button>
                    </td>
                    <td class="py-3 pl-2 pr-1 text-right whitespace-nowrap">
                      <div class="inline-flex items-center gap-1">
                        <button type="button" onclick="openDetailDrawer('vehicles', '${escapeHtml(v.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 flex items-center justify-center"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                        <button type="button" onclick="openCrudModal('vehicles', 'edit', '${escapeHtml(v.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 flex items-center justify-center"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                        <button type="button" onclick="confirmDeleteRow('vehicles', '${escapeHtml(v.id)}', '${escapeHtml(v.model)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar('vehicles', totalItems, totalPages, startIdx, pageItems.length)}
      `;
      refreshIcons();
    }

    /* =========================================================================
       12. VIEW 4 & 6: ANALYTICS TRIPS & TRIPS MANAGEMENT (FULL CRUD)
       ========================================================================= */
    function renderAnalyticsTripsView(container) {
      const totalKm = appState.trips.reduce((s, t) => s + Number(t.distanceKm || 0), 0);
      const totalTripRev = appState.trips.reduce((s, t) => s + Number(t.revenue || 0), 0);
      const completedRate = appState.trips.length
        ? Math.round((appState.trips.filter((t) => t.status === 'Completed' || t.status === 'In Transit').length / appState.trips.length) * 100)
        : 0;

      container.innerHTML = `
        <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-stagger">
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${formatNumber(totalKm)} km</p><p class="text-xs text-slate-500 mt-1">Total Jarak Tempuh</p></div>
            <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center"><i data-lucide="route" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${formatCurrency(totalTripRev)}</p><p class="text-xs text-slate-500 mt-1">Revenue Pengiriman</p></div>
            <div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="banknote" class="w-5 h-5"></i></div>
          </div>
          <div class="saas-card p-5 flex items-center justify-between">
            <div><p class="font-display font-bold text-2xl text-slate-900">${completedRate}%</p><p class="text-xs text-slate-500 mt-1">On-Time & Active SLA</p></div>
            <div class="w-10 h-10 rounded-full bg-amber-50 text-accent-600 flex items-center justify-center"><i data-lucide="shield-check" class="w-5 h-5"></i></div>
          </div>
        </section>

        <section class="saas-card p-5 animate-stagger" style="animation-delay: 60ms;">
          <h2 class="font-display font-bold text-[15px] text-slate-900 pb-3 border-b border-slate-100">Jarak (KM) vs Pendapatan ($) Per Rute</h2>
          <div class="relative h-[230px] mt-4"><canvas id="tripsAnalyticsChart"></canvas></div>
        </section>

        <section class="saas-card p-5 animate-stagger" style="animation-delay: 110ms;">
          ${buildTripsTableCardHeader()}
          <div id="tripsTableMount" class="mt-2"></div>
        </section>
      `;

      renderTripsTableOnly();

      safeCreateChart('tripsAnalyticsChart', {
        type: 'bar',
        data: {
          labels: appState.trips.map((t) => t.id),
          datasets: [
            { label: 'Revenue ($)', data: appState.trips.map((t) => t.revenue), backgroundColor: '#4F46E5', borderRadius: 5 },
            { label: 'Jarak (x10 KM)', data: appState.trips.map((t) => t.distanceKm * 10), backgroundColor: '#F59E0B', borderRadius: 5 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
          scales: { x: { grid: { display: false }, border: { display: false } }, y: { grid: { color: '#F1F5F9' }, border: { display: false } } },
        },
      });
    }

    function renderTripsView(container) {
      container.innerHTML = `
        <section class="saas-card p-5 animate-stagger">
          ${buildTripsTableCardHeader()}
          <div id="tripsTableMount" class="mt-2"></div>
        </section>
      `;
      renderTripsTableOnly();
    }

    function buildTripsTableCardHeader() {
      return `
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 class="font-display font-bold text-[15px] text-slate-900">Log Perjalanan & Dispatch</h2>
            <p class="text-xs text-slate-400">Kelola rute pengiriman, pengemudi, jarak tempuh, dan status real-time</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="relative">
              <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              <input type="text" value="${escapeHtml(tableState.trips.search)}" oninput="updateTableSearch('trips', this.value)"
                placeholder="Cari rute / pengemudi..." class="w-44 h-8 pl-8 pr-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white" />
            </div>
            <select onchange="updateTableFilter('trips', this.value)" class="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600">
              <option value="ALL" ${tableState.trips.filter === 'ALL' ? 'selected' : ''}>Semua Status</option>
              <option value="Completed" ${tableState.trips.filter === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="In Transit" ${tableState.trips.filter === 'In Transit' ? 'selected' : ''}>In Transit</option>
              <option value="Scheduled" ${tableState.trips.filter === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
              <option value="Delayed" ${tableState.trips.filter === 'Delayed' ? 'selected' : ''}>Delayed</option>
            </select>
            <button type="button" onclick="openCrudModal('trips', 'create')"
              class="h-8 px-3 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> Buat Trip
            </button>
          </div>
        </div>
      `;
    }

    function renderTripsTableOnly() {
      const mount = document.getElementById('tripsTableMount');
      if (!mount) return;
      const st = tableState.trips;
      const { pageItems, totalItems, totalPages, startIdx } = getProcessedTableData('trips');
      const allPageSelected = pageItems.length > 0 && pageItems.every((i) => st.selected.includes(i.id));

      if (!pageItems.length) {
        mount.innerHTML = renderBulkActionBar('trips') + renderEmptyTableState('trips');
        refreshIcons();
        return;
      }

      mount.innerHTML = `
        ${renderBulkActionBar('trips')}
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr class="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th class="py-2.5 pl-1 pr-2 w-8"><input type="checkbox" class="custom-checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAll('trips', this.checked)" /></th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('trips', 'route')">RUTE & ARMADA ${renderSortIndicator('trips', 'route')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('trips', 'driver')">PENGEMUDI ${renderSortIndicator('trips', 'driver')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('trips', 'distanceKm')">JARAK ${renderSortIndicator('trips', 'distanceKm')}</th>
                <th class="py-2.5 px-2 cursor-pointer text-right" onclick="toggleTableSort('trips', 'revenue')">REVENUE ${renderSortIndicator('trips', 'revenue')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('trips', 'status')">STATUS ${renderSortIndicator('trips', 'status')}</th>
                <th class="py-2.5 pl-2 pr-1 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${pageItems.map((t) => `
                <tr class="hover:bg-brand-50/35 transition">
                  <td class="py-3 pl-1 pr-2"><input type="checkbox" class="custom-checkbox" ${st.selected.includes(t.id) ? 'checked' : ''} onchange="toggleSelectRow('trips', '${escapeHtml(t.id)}', this.checked)" /></td>
                  <td class="py-3 px-2 cursor-pointer" onclick="openDetailDrawer('trips', '${escapeHtml(t.id)}')">
                    <p class="font-bold text-slate-800">${escapeHtml(t.route)}</p>
                    <p class="text-[11px] text-slate-400">${escapeHtml(t.fleetCode)} • ${escapeHtml(t.date)}</p>
                  </td>
                  <td class="py-3 px-2">
                    <div class="flex items-center gap-2">
                      <img src="${escapeHtml(t.driverAvatar || AVATAR_FALLBACK)}" alt="${escapeHtml(t.driver)}" onerror="this.onerror=null;this.src=AVATAR_FALLBACK;"
                        class="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0" />
                      <span class="font-medium text-slate-700">${escapeHtml(t.driver)}</span>
                    </div>
                  </td>
                  <td class="py-3 px-2 font-semibold text-slate-600">${formatNumber(t.distanceKm)} km</td>
                  <td class="py-3 px-2 text-right font-bold text-slate-800">${formatCurrency(t.revenue)}</td>
                  <td class="py-3 px-2">
                    <button type="button" onclick="quickCycleStatus('trips', '${escapeHtml(t.id)}')" title="Klik untuk ganti status">${getStatusBadge(t.status)}</button>
                  </td>
                  <td class="py-3 pl-2 pr-1 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1">
                      <button type="button" onclick="openDetailDrawer('trips', '${escapeHtml(t.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 flex items-center justify-center"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="openCrudModal('trips', 'edit', '${escapeHtml(t.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 flex items-center justify-center"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="confirmDeleteRow('trips', '${escapeHtml(t.id)}', '${escapeHtml(t.route)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar('trips', totalItems, totalPages, startIdx, pageItems.length)}
      `;
      refreshIcons();
    }

    /* =========================================================================
       13. VIEW 7: MAINTENANCE & EXPENSES SYNC (FULL CRUD)
       ========================================================================= */
    function renderMaintenanceView(container) {
      const m = computeLiveMetrics();
      const totalMaintCost = appState.maintenance.reduce((s, x) => s + Number(x.cost || 0), 0);

      container.innerHTML = `
        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-stagger">
          <div class="xl:col-span-4 space-y-4">
            <div class="saas-card p-5 flex items-center justify-between">
              <div><p class="font-display font-bold text-2xl text-slate-900">${formatCurrency(totalMaintCost)}</p><p class="text-xs text-slate-500 mt-1">Total Biaya Work Order (Sinkron ke Finance)</p></div>
              <div class="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center"><i data-lucide="receipt" class="w-5 h-5"></i></div>
            </div>
            <div class="saas-card p-5">
              <h3 class="font-display font-bold text-sm text-slate-900 mb-3">Distribusi Biaya Kategori</h3>
              <div class="relative h-[165px]"><canvas id="maintBreakdownChart"></canvas></div>
            </div>
          </div>

          <div class="saas-card xl:col-span-8 p-5">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 class="font-display font-bold text-[15px] text-slate-900">Work Order & Pemeliharaan</h2>
                <p class="text-xs text-slate-400">Setiap perubahan biaya otomatis memperbarui grafik Expenses di menu Finance</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <div class="relative">
                  <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                  <input type="text" value="${escapeHtml(tableState.maintenance.search)}" oninput="updateTableSearch('maintenance', this.value)"
                    placeholder="Cari WO / servis..." class="w-40 h-8 pl-8 pr-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white" />
                </div>
                <select onchange="updateTableFilter('maintenance', this.value)" class="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600">
                  <option value="ALL" ${tableState.maintenance.filter === 'ALL' ? 'selected' : ''}>Semua Status</option>
                  <option value="Completed" ${tableState.maintenance.filter === 'Completed' ? 'selected' : ''}>Completed</option>
                  <option value="In Progress" ${tableState.maintenance.filter === 'In Progress' ? 'selected' : ''}>In Progress</option>
                  <option value="Scheduled" ${tableState.maintenance.filter === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
                </select>
                <button type="button" onclick="openCrudModal('maintenance', 'create')"
                  class="h-8 px-3 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i> Work Order
                </button>
              </div>
            </div>
            <div id="maintenanceTableMount" class="mt-2"></div>
          </div>
        </section>
      `;

      renderMaintenanceTableOnly();

      safeCreateChart('maintBreakdownChart', {
        type: 'bar',
        data: {
          labels: m.expenseBreakdown.map((e) => e.label),
          datasets: [{
            data: m.expenseBreakdown.map((e) => e.value),
            backgroundColor: m.expenseBreakdown.map((e) => e.color),
            borderRadius: 6,
            barThickness: 20,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10 } } }, y: { grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { callback: (v) => formatCurrency(v, true) } } },
        },
      });
    }

    function renderMaintenanceTableOnly() {
      const mount = document.getElementById('maintenanceTableMount');
      if (!mount) return;
      const st = tableState.maintenance;
      const { pageItems, totalItems, totalPages, startIdx } = getProcessedTableData('maintenance');
      const allPageSelected = pageItems.length > 0 && pageItems.every((i) => st.selected.includes(i.id));

      if (!pageItems.length) {
        mount.innerHTML = renderBulkActionBar('maintenance') + renderEmptyTableState('maintenance');
        refreshIcons();
        return;
      }

      mount.innerHTML = `
        ${renderBulkActionBar('maintenance')}
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr class="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th class="py-2.5 pl-1 pr-2 w-8"><input type="checkbox" class="custom-checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAll('maintenance', this.checked)" /></th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('maintenance', 'workOrder')">WORK ORDER ${renderSortIndicator('maintenance', 'workOrder')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('maintenance', 'category')">KATEGORI ${renderSortIndicator('maintenance', 'category')}</th>
                <th class="py-2.5 px-2 cursor-pointer text-right" onclick="toggleTableSort('maintenance', 'cost')">BIAYA ${renderSortIndicator('maintenance', 'cost')}</th>
                <th class="py-2.5 px-2 cursor-pointer" onclick="toggleTableSort('maintenance', 'status')">STATUS ${renderSortIndicator('maintenance', 'status')}</th>
                <th class="py-2.5 pl-2 pr-1 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${pageItems.map((m) => `
                <tr class="hover:bg-brand-50/35 transition">
                  <td class="py-3 pl-1 pr-2"><input type="checkbox" class="custom-checkbox" ${st.selected.includes(m.id) ? 'checked' : ''} onchange="toggleSelectRow('maintenance', '${escapeHtml(m.id)}', this.checked)" /></td>
                  <td class="py-3 px-2 cursor-pointer" onclick="openDetailDrawer('maintenance', '${escapeHtml(m.id)}')">
                    <p class="font-bold text-slate-800">${escapeHtml(m.workOrder)} — ${escapeHtml(m.vehicle)}</p>
                    <p class="text-[11px] text-slate-400 truncate max-w-[230px]">${escapeHtml(m.service)}</p>
                  </td>
                  <td class="py-3 px-2"><span class="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">${escapeHtml(m.category)}</span></td>
                  <td class="py-3 px-2 text-right font-bold text-slate-800">${formatCurrency(m.cost)}</td>
                  <td class="py-3 px-2"><button type="button" onclick="quickCycleStatus('maintenance', '${escapeHtml(m.id)}')">${getStatusBadge(m.status)}</button></td>
                  <td class="py-3 pl-2 pr-1 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1">
                      <button type="button" onclick="openDetailDrawer('maintenance', '${escapeHtml(m.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 flex items-center justify-center"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="openCrudModal('maintenance', 'edit', '${escapeHtml(m.id)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 flex items-center justify-center"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="confirmDeleteRow('maintenance', '${escapeHtml(m.id)}', '${escapeHtml(m.workOrder)}')" class="w-7 h-7 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBar('maintenance', totalItems, totalPages, startIdx, pageItems.length)}
      `;
      refreshIcons();
    }

    /* =========================================================================
       14. VIEW 8: SETTINGS & PERSISTENCE WORKSPACE
       ========================================================================= */
    function renderSettingsView(container) {
      const p = appState.profile;
      container.innerHTML = `
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 animate-stagger">
          <div class="saas-card lg:col-span-7 p-6">
            <h2 class="font-display font-bold text-base text-slate-900 pb-3 border-b border-slate-100">Profil Administrator Armada</h2>
            <form onsubmit="handleSaveSettings(event)" class="mt-4 space-y-4">
              <div class="flex items-center gap-4">
                <img id="settingsAvatarPreview" src="${escapeHtml(p.avatar)}" onerror="this.onerror=null;this.src=AVATAR_FALLBACK;"
                  class="w-16 h-16 rounded-full object-cover ring-4 ring-brand-50 border border-slate-200" />
                <div class="flex-1">
                  <label class="block text-xs font-semibold text-slate-700 mb-1">URL Foto Profil (HD)</label>
                  <input id="setAvatarUrl" type="url" value="${escapeHtml(p.avatar)}" oninput="document.getElementById('settingsAvatarPreview').src = this.value || AVATAR_FALLBACK"
                    class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
                  <input id="setName" type="text" required value="${escapeHtml(p.name)}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Email Korporat</label>
                  <input id="setEmail" type="email" required value="${escapeHtml(p.email)}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Jabatan</label>
                  <input id="setRole" type="text" value="${escapeHtml(p.role)}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Nama Organisasi</label>
                  <input id="setCompany" type="text" value="${escapeHtml(p.company)}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
                </div>
              </div>
              <div class="pt-2 flex justify-end">
                <button type="submit" class="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition">
                  Simpan Profil
                </button>
              </div>
            </form>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="saas-card p-5">
              <h3 class="font-display font-bold text-sm text-slate-900 pb-3 border-b border-slate-100">Preferensi Notifikasi</h3>
              <div class="mt-3 space-y-3 text-xs">
                <label class="flex items-center justify-between cursor-pointer">
                  <span>Ringkasan Keuangan Harian via Email</span>
                  <input type="checkbox" class="custom-checkbox" ${p.alertsEmail ? 'checked' : ''} onchange="toggleProfilePref('alertsEmail', this.checked)" />
                </label>
                <label class="flex items-center justify-between cursor-pointer">
                  <span>Peringatan Jadwal Maintenance Kritis</span>
                  <input type="checkbox" class="custom-checkbox" ${p.alertsMaintenance ? 'checked' : ''} onchange="toggleProfilePref('alertsMaintenance', this.checked)" />
                </label>
                <label class="flex items-center justify-between cursor-pointer">
                  <span>Notifikasi Ambang Batas Emisi CO2</span>
                  <input type="checkbox" class="custom-checkbox" ${p.alertsEmission ? 'checked' : ''} onchange="toggleProfilePref('alertsEmission', this.checked)" />
                </label>
              </div>
            </div>

            <div class="saas-card p-5">
              <h3 class="font-display font-bold text-sm text-slate-900 pb-3 border-b border-slate-100">Manajemen Data Lokal</h3>
              <p class="text-xs text-slate-500 mt-2.5 leading-relaxed">Seluruh perubahan CRUD tersimpan otomatis di <code>localStorage</code> browser Anda.</p>
              <div class="mt-4 flex flex-wrap gap-2">
                <button type="button" onclick="exportAllJsonBackup()" class="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition flex items-center gap-1.5">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i> Backup JSON
                </button>
                <button type="button" onclick="confirmResetDefaultData()" class="px-3.5 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition flex items-center gap-1.5">
                  <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Data Default
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function handleSaveSettings(e) {
      e.preventDefault();
      appState.profile.name = document.getElementById('setName').value.trim() || 'Raka Pratama';
      appState.profile.email = document.getElementById('setEmail').value.trim() || 'raka.pratama@heroesfleet.io';
      appState.profile.role = document.getElementById('setRole').value.trim() || 'VP of Fleet Operations';
      appState.profile.company = document.getElementById('setCompany').value.trim() || 'Heroes Fleet';
      appState.profile.avatar = document.getElementById('setAvatarUrl').value.trim() || AVATAR_FALLBACK;
      saveState();
      renderTopbarProfile();
      showToast('Profil administrator berhasil diperbarui.', 'success');
    }

    function toggleProfilePref(key, val) {
      appState.profile[key] = val;
      saveState();
      showToast('Preferensi notifikasi disimpan.', 'info');
    }

    function exportAllJsonBackup() {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'heroes-fleet-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Backup seluruh data berhasil diunduh.', 'success');
    }

    /* =========================================================================
       15. UNIVERSAL TABLE CONTROLS (SEARCH, FILTER, SORT, PAGINATION, BULK)
       ========================================================================= */
    function reRenderEntityTable(entity) {
      if (entity === 'fleets') renderFleetsTableOnly();
      else if (entity === 'vehicles') renderVehiclesTableOnly();
      else if (entity === 'trips') renderTripsTableOnly();
      else if (entity === 'maintenance') renderMaintenanceTableOnly();
    }

    function updateTableSearch(entity, val) {
      tableState[entity].search = val;
      tableState[entity].page = 1;
      reRenderEntityTable(entity);
    }

    function updateTableFilter(entity, val) {
      tableState[entity].filter = val;
      tableState[entity].page = 1;
      reRenderEntityTable(entity);
    }

    function toggleTableSort(entity, key) {
      const st = tableState[entity];
      if (st.sortKey === key) {
        st.sortDir = st.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        st.sortKey = key;
        st.sortDir = 'desc';
      }
      reRenderEntityTable(entity);
    }

    function changeTablePage(entity, page) {
      tableState[entity].page = Math.max(1, page);
      reRenderEntityTable(entity);
    }

    function updateTablePerPage(entity, perPage) {
      tableState[entity].perPage = Number(perPage) || 5;
      tableState[entity].page = 1;
      reRenderEntityTable(entity);
    }

    function resetTableFilters(entity) {
      tableState[entity].search = '';
      tableState[entity].filter = 'ALL';
      tableState[entity].page = 1;
      activeCrossFilter = null;
      const btn = document.getElementById('clearCrossFilterBtn');
      if (btn) btn.classList.add('hidden');
      renderCurrentRoute();
    }

    function toggleSelectRow(entity, id, checked) {
      const arr = tableState[entity].selected;
      if (checked && !arr.includes(id)) arr.push(id);
      if (!checked) tableState[entity].selected = arr.filter((x) => x !== id);
      reRenderEntityTable(entity);
    }

    function toggleSelectAll(entity, checked) {
      const { pageItems } = getProcessedTableData(entity);
      const ids = pageItems.map((i) => i.id);
      if (checked) {
        const merged = new Set([...tableState[entity].selected, ...ids]);
        tableState[entity].selected = Array.from(merged);
      } else {
        tableState[entity].selected = tableState[entity].selected.filter((id) => !ids.includes(id));
      }
      reRenderEntityTable(entity);
    }

    function quickCycleStatus(entity, id) {
      const cycles = {
        vehicles: ['Active', 'In Service', 'Idle'],
        trips: ['Scheduled', 'In Transit', 'Completed', 'Delayed'],
        maintenance: ['Scheduled', 'In Progress', 'Completed'],
        fleets: ['Optimal', 'Perlu Pantauan', 'Kritis'],
      };
      const item = appState[entity].find((x) => x.id === id);
      if (!item) return;
      const seq = cycles[entity] || [];
      const next = seq[(seq.indexOf(item.status) + 1) % seq.length];
      item.status = next;
      saveState();
      renderCurrentRoute();
      showToast(`Status diperbarui menjadi "${next}".`, 'success');
    }

    function bulkCycleStatus(entity) {
      const ids = tableState[entity].selected;
      if (!ids.length) return;
      const nextMap = { fleets: 'Optimal', vehicles: 'Active', trips: 'Completed', maintenance: 'Completed' };
      appState[entity].forEach((item) => {
        if (ids.includes(item.id)) item.status = nextMap[entity] || item.status;
      });
      tableState[entity].selected = [];
      saveState();
      renderCurrentRoute();
      showToast(`${ids.length} item diperbarui ke status "${nextMap[entity]}".`, 'success');
    }

    function confirmBulkDelete(entity) {
      const ids = [...tableState[entity].selected];
      if (!ids.length) return;
      openConfirmModal(
        `Hapus ${ids.length} Data Terpilih?`,
        'Tindakan ini akan menghapus seluruh baris yang dicentang dan memperbarui grafik secara real-time.',
        () => {
          appState[entity] = appState[entity].filter((item) => !ids.includes(item.id));
          tableState[entity].selected = [];
          saveState();
          renderCurrentRoute();
          showToast(`${ids.length} data berhasil dihapus.`, 'success');
        }
      );
    }

    function confirmDeleteRow(entity, id, label) {
      openConfirmModal(
        'Hapus Data?',
        `Anda yakin ingin menghapus "${label}"? Perubahan langsung disinkronkan ke seluruh grafik.`,
        () => {
          appState[entity] = appState[entity].filter((item) => item.id !== id);
          tableState[entity].selected = tableState[entity].selected.filter((x) => x !== id);
          saveState();
          closeDetailDrawer();
          renderCurrentRoute();
          showToast(`"${label}" berhasil dihapus.`, 'success');
        }
      );
    }

    /* =========================================================================
       16. FULL CRUD MODAL (CREATE & UPDATE WITH INLINE VALIDATION & IMAGE PREVIEW)
       ========================================================================= */
    const FORM_SCHEMAS = {
      fleets: {
        title: 'Data Performa Armada',
        fields: [
          { name: 'code', label: 'Kode Work Order (#WO)', type: 'text', required: true, placeholder: '# WO 992140' },
          { name: 'vehicleName', label: 'Model Armada', type: 'text', required: true, placeholder: 'Volvo FH16 Aero' },
          { name: 'driver', label: 'Nama Pengemudi', type: 'text', required: true, placeholder: 'Budi Santoso' },
          { name: 'region', label: 'Koridor Rute', type: 'text', required: true, placeholder: 'Jakarta — Surabaya' },
          { name: 'performance', label: 'Performance Rate (0-100%)', type: 'number', required: true, min: 0, max: 100 },
          { name: 'revenue', label: 'Revenue (USD)', type: 'number', required: true, min: 0 },
          { name: 'trend', label: 'Tren Revenue', type: 'select', options: ['up', 'down'] },
          { name: 'image', label: 'URL Foto Armada (HD)', type: 'image', placeholder: 'https://images.unsplash.com/...' },
        ],
      },
      vehicles: {
        title: 'Unit Kendaraan',
        fields: [
          { name: 'model', label: 'Model Kendaraan', type: 'text', required: true, placeholder: 'Scania R500 V8' },
          { name: 'plate', label: 'Nomor Plat', type: 'text', required: true, placeholder: 'B 9821 HF' },
          { name: 'type', label: 'Tipe Kendaraan', type: 'select', options: ['Heavy Truck', 'Electric Van', 'Container Truck', 'Box Truck'] },
          { name: 'fuelType', label: 'Jenis Bahan Bakar', type: 'select', options: ['Diesel Euro 6', 'Diesel B35', 'Electric EV', 'Hybrid'] },
          { name: 'mileage', label: 'Odometer (KM)', type: 'number', required: true, min: 0 },
          { name: 'efficiency', label: 'Efisiensi (0-100%)', type: 'number', required: true, min: 0, max: 100 },
          { name: 'status', label: 'Status Operasional', type: 'select', options: ['Active', 'In Service', 'Idle'] },
          { name: 'image', label: 'URL Foto Kendaraan (HD)', type: 'image', placeholder: 'https://images.unsplash.com/...' },
        ],
      },
      trips: {
        title: 'Perjalanan & Dispatch',
        fields: [
          { name: 'route', label: 'Rute Pengiriman', type: 'text', required: true, placeholder: 'Jakarta → Bandung' },
          { name: 'fleetCode', label: 'Kode Armada', type: 'text', required: true, placeholder: '# WO 123456' },
          { name: 'driver', label: 'Pengemudi', type: 'text', required: true, placeholder: 'Dimas Wijaya' },
          { name: 'distanceKm', label: 'Jarak Tempuh (KM)', type: 'number', required: true, min: 1 },
          { name: 'revenue', label: 'Nilai Kontrak / Revenue ($)', type: 'number', required: true, min: 0 },
          { name: 'date', label: 'Tanggal Dispatch', type: 'date', required: true },
          { name: 'status', label: 'Status Perjalanan', type: 'select', options: ['Scheduled', 'In Transit', 'Completed', 'Delayed'] },
          { name: 'driverAvatar', label: 'URL Avatar Pengemudi', type: 'image', placeholder: 'https://images.unsplash.com/...' },
        ],
      },
      maintenance: {
        title: 'Work Order Maintenance',
        fields: [
          { name: 'workOrder', label: 'Nomor Work Order', type: 'text', required: true, placeholder: 'MNT-2026-900' },
          { name: 'vehicle', label: 'Nama Kendaraan', type: 'text', required: true, placeholder: 'Volvo FH16 Aero Heavy' },
          { name: 'category', label: 'Kategori Biaya (Finance)', type: 'select', options: ['Maintenance', 'Labour Cost', 'Fuel', 'Other'] },
          { name: 'service', label: 'Deskripsi Pekerjaan', type: 'text', required: true, placeholder: 'Penggantian Kampas Rem' },
          { name: 'technician', label: 'Teknisi Penanggung Jawab', type: 'text', required: true, placeholder: 'Andi Kurniawan' },
          { name: 'cost', label: 'Estimasi Biaya (USD)', type: 'number', required: true, min: 0 },
          { name: 'date', label: 'Tanggal Jadwal', type: 'date', required: true },
          { name: 'priority', label: 'Prioritas', type: 'select', options: ['Critical', 'High', 'Medium', 'Low'] },
          { name: 'status', label: 'Status Pengerjaan', type: 'select', options: ['Scheduled', 'In Progress', 'Completed'] },
        ],
      },
    };

    function openCrudModal(entity, mode = 'create', id = null) {
      const schema = FORM_SCHEMAS[entity];
      if (!schema) return;
      crudContext = { entity, mode, id };

      const existing = mode === 'edit' ? appState[entity].find((x) => x.id === id) : null;
      document.getElementById('crudModalTitle').textContent = mode === 'edit' ? `Edit ${schema.title}` : `Tambah ${schema.title}`;
      document.getElementById('crudModalSubtitle').textContent = mode === 'edit'
        ? 'Perbarui data dan simpan untuk menyinkronkan grafik secara real-time.'
        : 'Masukkan data baru ke dalam sistem Heroes Fleet.';

      const fieldsContainer = document.getElementById('crudFormFields');
      fieldsContainer.innerHTML = schema.fields.map((f) => {
        const val = existing ? (existing[f.name] ?? '') : (f.type === 'date' ? '2026-12-11' : '');
        if (f.type === 'select') {
          return `
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">${escapeHtml(f.label)}</label>
              <select name="${f.name}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-brand-500">
                ${f.options.map((opt) => `<option value="${escapeHtml(opt)}" ${String(val) === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
              </select>
            </div>
          `;
        }
        if (f.type === 'image') {
          const fallback = f.name.toLowerCase().includes('avatar') ? AVATAR_FALLBACK : VEHICLE_FALLBACK;
          return `
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">${escapeHtml(f.label)}</label>
              <div class="flex items-center gap-3">
                <img id="preview_${f.name}" src="${escapeHtml(val || fallback)}" onerror="this.onerror=null;this.src='${fallback}';"
                  class="w-12 h-10 rounded-lg object-cover border border-slate-200 shrink-0 bg-slate-50" />
                <input type="url" name="${f.name}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder || '')}"
                  oninput="document.getElementById('preview_${f.name}').src = this.value || '${fallback}'"
                  class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500" />
              </div>
            </div>
          `;
        }
        return `
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              ${escapeHtml(f.label)} ${f.required ? '<span class="text-rose-500">*</span>' : ''}
            </label>
            <input type="${f.type}" name="${f.name}" value="${escapeHtml(val)}"
              ${f.min !== undefined ? `min="${f.min}"` : ''} ${f.max !== undefined ? `max="${f.max}"` : ''}
              placeholder="${escapeHtml(f.placeholder || '')}"
              class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 transition" />
            <p id="err_${f.name}" class="hidden text-[11px] text-rose-600 mt-1 font-medium"></p>
          </div>
        `;
      }).join('');

      const overlay = document.getElementById('crudModalOverlay');
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');
      refreshIcons();
    }

    function closeCrudModal() {
      const overlay = document.getElementById('crudModalOverlay');
      if (!overlay) return;
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }

    function handleCrudSubmit(e) {
      e.preventDefault();
      const { entity, mode, id } = crudContext;
      const schema = FORM_SCHEMAS[entity];
      if (!schema) return;

      const form = e.target;
      const data = {};
      let valid = true;

      schema.fields.forEach((f) => {
        const input = form.elements[f.name];
        const errEl = document.getElementById(`err_${f.name}`);
        if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
        if (input) input.classList.remove('border-rose-400', 'ring-2', 'ring-rose-100');

        const raw = input ? input.value.trim() : '';
        if (f.required && !raw) {
          valid = false;
          if (errEl) { errEl.textContent = `${f.label} wajib diisi.`; errEl.classList.remove('hidden'); }
          if (input) input.classList.add('border-rose-400', 'ring-2', 'ring-rose-100');
          return;
        }

        if (f.type === 'number') {
          const num = Number(raw);
          if (isNaN(num) || (f.min !== undefined && num < f.min) || (f.max !== undefined && num > f.max)) {
            valid = false;
            if (errEl) { errEl.textContent = `Masukkan angka valid (${f.min ?? 0} – ${f.max ?? '∞'}).`; errEl.classList.remove('hidden'); }
            if (input) input.classList.add('border-rose-400', 'ring-2', 'ring-rose-100');
            return;
          }
          data[f.name] = num;
        } else {
          data[f.name] = raw;
        }
      });

      if (!valid) {
        showToast('Periksa kembali input yang ditandai merah.', 'error');
        return;
      }

      // Compute derived status for fleets automatically
      if (entity === 'fleets') {
        data.status = data.performance >= 70 ? 'Optimal' : (data.performance >= 45 ? 'Perlu Pantauan' : 'Kritis');
        data.co2 = Math.max(120, Math.round(1100 - data.performance * 8));
        if (!data.image) data.image = 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80';
      }
      if (entity === 'vehicles' && !data.image) {
        data.image = 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=400&q=80';
      }
      if (entity === 'trips' && !data.driverAvatar) {
        data.driverAvatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80';
      }

      if (mode === 'edit' && id) {
        const idx = appState[entity].findIndex((x) => x.id === id);
        if (idx !== -1) {
          appState[entity][idx] = { ...appState[entity][idx], ...data };
        }
        showToast('Perubahan berhasil disimpan & grafik diperbarui.', 'success');
      } else {
        const prefix = { fleets: 'FL', vehicles: 'VH', trips: 'TR', maintenance: 'MT' }[entity] || 'ID';
        const newId = `${prefix}-${Date.now().toString().slice(-4)}`;
        appState[entity].unshift({ id: newId, ...data });
        showToast('Data baru berhasil ditambahkan & disinkronkan.', 'success');
      }

      saveState();
      closeCrudModal();
      renderCurrentRoute();
    }

    /* =========================================================================
       17. DETAIL SLIDE-OVER DRAWER
       ========================================================================= */
    function openDetailDrawer(entity, id) {
      const item = appState[entity]?.find((x) => x.id === id);
      if (!item) return;

      const badgeMap = { fleets: 'Fleet Performance', vehicles: 'Vehicle Asset', trips: 'Trip Dispatch', maintenance: 'Work Order' };
      document.getElementById('drawerCategoryBadge').textContent = badgeMap[entity] || entity;
      document.getElementById('drawerTitle').textContent = item.code || item.model || item.route || item.workOrder || id;

      const body = document.getElementById('drawerBody');
      const heroImg = item.image || item.driverAvatar;

      const detailPairs = Object.entries(item)
        .filter(([k]) => !['id', 'image', 'driverAvatar'].includes(k))
        .map(([k, v]) => {
          let displayVal = escapeHtml(v);
          if (k === 'revenue' || k === 'cost') displayVal = formatCurrency(v);
          else if (k === 'performance' || k === 'efficiency') displayVal = `${v}%`;
          else if (k === 'mileage' || k === 'distanceKm') displayVal = `${formatNumber(v)} km`;
          else if (k === 'status' || k === 'priority') displayVal = getStatusBadge(v);
          return `
            <div class="flex items-center justify-between py-2.5 border-b border-slate-100 text-xs">
              <span class="text-slate-400 capitalize font-medium">${escapeHtml(k.replace(/([A-Z])/g, ' $1'))}</span>
              <span class="font-semibold text-slate-800 text-right">${displayVal}</span>
            </div>
          `;
        }).join('');

      body.innerHTML = `
        ${heroImg ? `
          <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-44">
            <img src="${escapeHtml(heroImg)}" alt="Preview" onerror="this.onerror=null;this.src=VEHICLE_FALLBACK;"
              class="w-full h-full object-cover" />
          </div>
        ` : ''}
        <div class="bg-slate-50/70 rounded-xl border border-slate-200/70 px-4 py-1">
          ${detailPairs}
        </div>
      `;

      document.getElementById('drawerFooter').innerHTML = `
        <button type="button" onclick="confirmDeleteRow('${entity}', '${escapeHtml(id)}', '${escapeHtml(item.code || item.model || item.route || item.workOrder)}')"
          class="px-3.5 py-2 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-semibold transition">Hapus</button>
        <button type="button" onclick="closeDetailDrawer(); openCrudModal('${entity}', 'edit', '${escapeHtml(id)}');"
          class="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition flex items-center gap-1.5">
          <i data-lucide="pencil" class="w-3.5 h-3.5"></i> Edit Data
        </button>
      `;

      const overlay = document.getElementById('detailDrawerOverlay');
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');
      refreshIcons();
    }

    function closeDetailDrawer() {
      const overlay = document.getElementById('detailDrawerOverlay');
      if (!overlay) return;
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }

    /* =========================================================================
       18. CONFIRMATION & UPGRADE MODALS
       ========================================================================= */
    function openConfirmModal(title, message, onConfirm) {
      document.getElementById('confirmModalTitle').textContent = title;
      document.getElementById('confirmModalMessage').textContent = message;
      pendingConfirmCallback = onConfirm;
      const overlay = document.getElementById('confirmModalOverlay');
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');
      refreshIcons();
    }

    function closeConfirmModal() {
      pendingConfirmCallback = null;
      const overlay = document.getElementById('confirmModalOverlay');
      if (!overlay) return;
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }

    function confirmResetDefaultData() {
      openConfirmModal(
        'Reset Data ke Default?',
        'Seluruh perubahan CRUD lokal akan dikembalikan ke dataset awal Heroes Fleet.',
        () => {
          appState = cloneDeep(DEFAULT_STATE);
          Object.keys(tableState).forEach((k) => {
            tableState[k].search = '';
            tableState[k].filter = 'ALL';
            tableState[k].page = 1;
            tableState[k].selected = [];
          });
          activeCrossFilter = null;
          saveState();
          renderTopbarProfile();
          renderNotifications();
          renderCurrentRoute();
          showToast('Dataset berhasil dikembalikan ke kondisi awal.', 'success');
        }
      );
    }

    function openUpgradeModal() {
      const overlay = document.getElementById('upgradeModalOverlay');
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');
      refreshIcons();
    }

    function closeUpgradeModal() {
      const overlay = document.getElementById('upgradeModalOverlay');
      if (!overlay) return;
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }

    function activateEnterprisePlan() {
      appState.profile.plan = 'Heroes Enterprise AI (Trial)';
      saveState();
      closeUpgradeModal();
      showToast('Uji coba 14 hari Heroes Enterprise AI telah aktif!', 'success');
    }

    function handleBackdropClick(event, overlayId, closeFn) {
      if (event.target && event.target.id === overlayId) {
        closeFn();
      }
    }

    /* =========================================================================
       19. GLOBAL EVENT LISTENERS & BOOTSTRAP
       ========================================================================= */
    document.addEventListener('click', (e) => {
      if (
        !e.target.closest('.dropdown-panel') &&
        !e.target.closest('#scheduleBtn') &&
        !e.target.closest('#notifBtn') &&
        !e.target.closest('#profileBtn') &&
        !e.target.closest('#widgetsBtn') &&
        !e.target.closest('#globalSearchInput') &&
        !e.target.closest('#globalSearchDropdown')
      ) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        closeCrudModal();
        closeDetailDrawer();
        closeConfirmModal();
        closeUpgradeModal();
        closeMobileSidebar();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('globalSearchInput');
        if (searchInput) searchInput.focus();
      }
    });

    document.getElementById('confirmModalActionBtn').addEventListener('click', () => {
      const cb = pendingConfirmCallback;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });

    // Initial Production Boot
    window.addEventListener('DOMContentLoaded', () => {
      renderTopbarProfile();
      renderNotifications();
      navigateTo('analytics-finance');
    });
