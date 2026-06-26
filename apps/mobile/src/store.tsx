import React, { createContext, useCallback, useContext, useMemo, useReducer } from "react";
import {
  BasketSummary,
  ConfirmationDecision,
  DeliveryMode,
  DEFAULT_GUARDRAILS,
  Guardrails,
  HouseholdMember,
  MEMBERS,
  MemberRole,
  PlacedOrder,
  Zone,
  ZoneId,
  ZONES,
} from "@amazon-touch/core";

type Toast = { id: number; message: string; tone: "success" | "info" | "warning" };

interface State {
  guardrails: Guardrails;
  defaultMode: DeliveryMode;
  householdMode: "solo" | "shared";
  zones: Zone[];
  members: HouseholdMember[];
  orders: PlacedOrder[];
  toast: Toast | null;
}

type ZoneInput = {
  name: string;
  room: string;
  icon: string;
  tint: string;
  productIds: string[];
  ownerMemberId?: string | null;
};

type Action =
  | { type: "PLACE_ORDER"; order: PlacedOrder }
  | { type: "SET_GUARDRAILS"; patch: Partial<Guardrails> }
  | { type: "SET_DEFAULT_MODE"; mode: DeliveryMode }
  | { type: "SET_HOUSEHOLD_MODE"; mode: "solo" | "shared" }
  | { type: "ADD_ZONE"; zone: Zone }
  | { type: "UPDATE_ZONE"; id: ZoneId; patch: Partial<Zone> }
  | { type: "REMOVE_ZONE"; id: ZoneId }
  | { type: "SET_MEMBER_ROLE"; id: string; role: MemberRole }
  | { type: "SHOW_TOAST"; toast: Toast }
  | { type: "HIDE_TOAST" };

const initialState: State = {
  guardrails: DEFAULT_GUARDRAILS,
  defaultMode: "simple",
  householdMode: "shared",
  zones: ZONES.map((z) => ({ ...z, productIds: [...z.productIds] })),
  members: MEMBERS.map((m) => ({ ...m })),
  orders: [],
  toast: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "PLACE_ORDER":
      return { ...state, orders: [action.order, ...state.orders] };
    case "SET_GUARDRAILS":
      return { ...state, guardrails: { ...state.guardrails, ...action.patch } };
    case "SET_DEFAULT_MODE":
      return { ...state, defaultMode: action.mode };
    case "SET_HOUSEHOLD_MODE":
      return { ...state, householdMode: action.mode };
    case "ADD_ZONE":
      return { ...state, zones: [...state.zones, action.zone] };
    case "UPDATE_ZONE":
      return { ...state, zones: state.zones.map((z) => (z.id === action.id ? { ...z, ...action.patch } : z)) };
    case "REMOVE_ZONE":
      return { ...state, zones: state.zones.filter((z) => z.id !== action.id) };
    case "SET_MEMBER_ROLE":
      return { ...state, members: state.members.map((m) => (m.id === action.id ? { ...m, role: action.role } : m)) };
    case "SHOW_TOAST":
      return { ...state, toast: action.toast };
    case "HIDE_TOAST":
      return { ...state, toast: null };
    default:
      return state;
  }
}

interface StoreValue extends State {
  placeOrder: (input: {
    zoneId: ZoneId | null;
    mode: DeliveryMode;
    summary: BasketSummary;
    decision: ConfirmationDecision;
  }) => PlacedOrder;
  setGuardrails: (patch: Partial<Guardrails>) => void;
  setDefaultMode: (mode: DeliveryMode) => void;
  setHouseholdMode: (mode: "solo" | "shared") => void;
  addZone: (input: ZoneInput) => Zone;
  updateZone: (id: ZoneId, patch: Partial<Zone>) => void;
  removeZone: (id: ZoneId) => void;
  getZoneById: (id: ZoneId) => Zone | undefined;
  setMemberRole: (id: string, role: MemberRole) => void;
  showToast: (message: string, tone?: Toast["tone"]) => void;
  hideToast: () => void;
  getOrder: (id: string) => PlacedOrder | undefined;
}

const StoreContext = createContext<StoreValue | null>(null);

let toastSeq = 0;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const showToast = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const toast = { id: ++toastSeq, message, tone };
    dispatch({ type: "SHOW_TOAST", toast });
    setTimeout(() => dispatch({ type: "HIDE_TOAST" }), 2600);
  }, []);

  const placeOrder: StoreValue["placeOrder"] = useCallback((input) => {
    const order: PlacedOrder = {
      id: `ord_${Date.now().toString(36)}`,
      zoneId: input.zoneId,
      mode: input.mode,
      summary: input.summary,
      status: "placed",
      placedAt: Date.now(),
      etaLabel: input.summary.etaLabel,
    };
    dispatch({ type: "PLACE_ORDER", order });
    return order;
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      placeOrder,
      setGuardrails: (patch) => dispatch({ type: "SET_GUARDRAILS", patch }),
      setDefaultMode: (mode) => dispatch({ type: "SET_DEFAULT_MODE", mode }),
      setHouseholdMode: (mode) => dispatch({ type: "SET_HOUSEHOLD_MODE", mode }),
      addZone: (input) => {
        const id = `zone_${Date.now().toString(36)}`;
        const zone: Zone = {
          id,
          name: input.name,
          room: input.room,
          icon: input.icon,
          tint: input.tint,
          productIds: [...input.productIds],
          deepLink: `amazontouch://zone/${id}`,
          ownerMemberId: input.ownerMemberId ?? null,
        };
        dispatch({ type: "ADD_ZONE", zone });
        return zone;
      },
      updateZone: (id, patch) => dispatch({ type: "UPDATE_ZONE", id, patch }),
      removeZone: (id) => dispatch({ type: "REMOVE_ZONE", id }),
      getZoneById: (id) => state.zones.find((z) => z.id === id),
      setMemberRole: (id, role) => dispatch({ type: "SET_MEMBER_ROLE", id, role }),
      showToast,
      hideToast: () => dispatch({ type: "HIDE_TOAST" }),
      getOrder: (id) => state.orders.find((o) => o.id === id),
    }),
    [state, placeOrder, showToast],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
