import TransactionList from "@/components/catalog/TransactionList";
import RiskMetricCard from "@/components/catalog/RiskMetricCard";
import CFOSummaryCard from "@/components/catalog/CFOSummaryCard";
import AuditTrail from "@/components/catalog/AuditTrail";
import DataTable from "@/components/catalog/DataTable";
import StatCard from "@/components/catalog/StatCard";

// A2UI Standard Components — Layout
import Row from "@/components/catalog/Row";
import Column from "@/components/catalog/Column";
import List from "@/components/catalog/List";

// A2UI Standard Components — Display
import Text from "@/components/catalog/Text";
import A2UIImage from "@/components/catalog/A2UIImage";
import Icon from "@/components/catalog/Icon";
import Divider from "@/components/catalog/Divider";

// A2UI Standard Components — Interactive
import Button from "@/components/catalog/Button";
import TextField from "@/components/catalog/TextField";
import CheckBox from "@/components/catalog/CheckBox";
import Slider from "@/components/catalog/Slider";
import DateTimeInput from "@/components/catalog/DateTimeInput";
import ChoicePicker from "@/components/catalog/ChoicePicker";

// A2UI Standard Components — Container
import Card from "@/components/catalog/Card";
import Modal from "@/components/catalog/Modal";
import Tabs from "@/components/catalog/Tabs";

export const CATALOG: Record<string, React.ComponentType<any>> = {
  // Domain-specific banking components
  "transaction-list": TransactionList,
  "risk-metric-card": RiskMetricCard,
  "cfo-summary-card": CFOSummaryCard,
  "audit-trail": AuditTrail,
  "data-table": DataTable,
  "stat-card": StatCard,

  // A2UI Standard — Layout
  "row": Row,
  "column": Column,
  "list": List,

  // A2UI Standard — Display
  "text": Text,
  "image": A2UIImage,
  "icon": Icon,
  "divider": Divider,

  // A2UI Standard — Interactive
  "button": Button,
  "text-field": TextField,
  "checkbox": CheckBox,
  "slider": Slider,
  "date-time-input": DateTimeInput,
  "choice-picker": ChoicePicker,

  // A2UI Standard — Container
  "card": Card,
  "modal": Modal,
  "tabs": Tabs,
};
