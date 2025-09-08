"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Switch,
} from "@/components/ui/switch"
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { 
  Save,
  Globe,
  Building,
  CreditCard,
  Bell,
  Shield,
  Database,
  Palette,
  Users
} from "lucide-react"

// Mock settings data
const settingsData = {
  general: {
    businessName: "Tiklay Espacio de Bienestar",
    businessAddress: "Av. Principal 123, Ciudad",
    businessPhone: "+54 11 1234-5678",
    businessEmail: "info@tiklay.com",
    timezone: "America/Argentina/Buenos_Aires",
    language: "es",
    currency: "ARS"
  },
  payments: {
    medicalServiceFee: 1000,
    defaultPaymentMethod: "TRANSFER",
    paymentReminderDays: 3,
    autoGenerateInvoices: true,
    mercadopagoEnabled: false,
    mercadopagoAccessToken: ""
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    reminderBeforeClass: 24,
    paymentReminders: true,
    lowBalanceAlert: true
  },
  security: {
    sessionTimeout: 30,
    twoFactorAuth: false,
    passwordMinLength: 8,
    requireStrongPassword: true,
    loginAttempts: 5
  },
  appearance: {
    theme: "light",
    primaryColor: "#3b82f6",
    logo: "/logo.svg",
    favicon: "/favicon.ico"
  }
}

const languageOptions = [
  { value: "es", label: "Español", flag: "🇦🇷" },
  { value: "en", label: "English", flag: "🇺🇸" },
  { value: "pt", label: "Português", flag: "🇧🇷" }
]

const currencyOptions = [
  { value: "ARS", label: "Peso Argentino (ARS)", symbol: "$" },
  { value: "USD", label: "Dólar (USD)", symbol: "USD$" },
  { value: "EUR", label: "Euro (EUR)", symbol: "€" }
]

const timezoneOptions = [
  { value: "America/Argentina/Buenos_Aires", label: "Buenos Aires (GMT-3)" },
  { value: "America/Mexico_City", label: "Ciudad de México (GMT-6)" },
  { value: "America/Santiago", label: "Santiago (GMT-3)" },
  { value: "America/Montevideo", label: "Montevideo (GMT-3)" }
]

export default function SettingsPage() {
  const [settings, setSettings] = useState(settingsData)
  const [activeTab, setActiveTab] = useState("general")
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    // Show success message
  }

  const updateSettings = (section: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
          <p className="text-muted-foreground">
            Gestiona la configuración de tu cuenta y preferencias del sistema.
          </p>
        </div>
        <Button onClick={handleSave} disabled={isLoading}>
          <Save className="mr-2 h-4 w-4" />
          {isLoading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general" className="flex items-center space-x-2">
            <Globe className="h-4 w-4" />
            <span>General</span>
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center space-x-2">
            <CreditCard className="h-4 w-4" />
            <span>Pagos</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Notificaciones</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center space-x-2">
            <Palette className="h-4 w-4" />
            <span>Apariencia</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Building className="h-5 w-5" />
                  <span>Información del Negocio</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Nombre del Negocio</Label>
                  <Input
                    id="businessName"
                    value={settings.general.businessName}
                    onChange={(e) => updateSettings("general", "businessName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessAddress">Dirección</Label>
                  <Input
                    id="businessAddress"
                    value={settings.general.businessAddress}
                    onChange={(e) => updateSettings("general", "businessAddress", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessPhone">Teléfono</Label>
                  <Input
                    id="businessPhone"
                    value={settings.general.businessPhone}
                    onChange={(e) => updateSettings("general", "businessPhone", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessEmail">Email</Label>
                  <Input
                    id="businessEmail"
                    type="email"
                    value={settings.general.businessEmail}
                    onChange={(e) => updateSettings("general", "businessEmail", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Regional</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="language">Idioma</Label>
                  <Select value={settings.general.language} onValueChange={(value) => updateSettings("general", "language", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languageOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center space-x-2">
                            <span>{option.flag}</span>
                            <span>{option.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Zona Horaria</Label>
                  <Select value={settings.general.timezone} onValueChange={(value) => updateSettings("general", "timezone", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezoneOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Moneda</Label>
                  <Select value={settings.general.currency} onValueChange={(value) => updateSettings("general", "currency", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencyOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Configuración de Pagos</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="medicalServiceFee">Servicio Médico (Monto Fijo)</Label>
                  <Input
                    id="medicalServiceFee"
                    type="number"
                    value={settings.payments.medicalServiceFee}
                    onChange={(e) => updateSettings("payments", "medicalServiceFee", Number(e.target.value))}
                  />
                  <p className="text-sm text-muted-foreground">
                    Este monto se agrega a todas las actividades
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="defaultPaymentMethod">Método de Pago Predeterminado</Label>
                  <Select value={settings.payments.defaultPaymentMethod} onValueChange={(value) => updateSettings("payments", "defaultPaymentMethod", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CASH">Efectivo</SelectItem>
                      <SelectItem value="TRANSFER">Transferencia</SelectItem>
                      <SelectItem value="MERCADO_PAGO">Mercado Pago</SelectItem>
                      <SelectItem value="CREDIT_CARD">Tarjeta de Crédito</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Generar Facturas Automáticamente</Label>
                    <p className="text-sm text-muted-foreground">
                      Crea facturas automáticamente cuando se registra un pago
                    </p>
                  </div>
                  <Switch
                    checked={settings.payments.autoGenerateInvoices}
                    onCheckedChange={(checked) => updateSettings("payments", "autoGenerateInvoices", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Habilitar Mercado Pago</Label>
                    <p className="text-sm text-muted-foreground">
                      Permite pagos online a través de Mercado Pago
                    </p>
                  </div>
                  <Switch
                    checked={settings.payments.mercadopagoEnabled}
                    onCheckedChange={(checked) => updateSettings("payments", "mercadopagoEnabled", checked)}
                  />
                </div>
              </div>

              {settings.payments.mercadopagoEnabled && (
                <div className="space-y-2">
                  <Label htmlFor="mercadopagoAccessToken">Token de Acceso de Mercado Pago</Label>
                  <Input
                    id="mercadopagoAccessToken"
                    type="password"
                    value={settings.payments.mercadopagoAccessToken}
                    onChange={(e) => updateSettings("payments", "mercadopagoAccessToken", e.target.value)}
                    placeholder="APP_USR-..."
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Preferencias de Notificación</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por Email</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibe notificaciones importantes por correo electrónico
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => updateSettings("notifications", "emailNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por SMS</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibe alertas importantes por mensaje de texto
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.smsNotifications}
                    onCheckedChange={(checked) => updateSettings("notifications", "smsNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones Push</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibe notificaciones en tiempo real en la aplicación
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.pushNotifications}
                    onCheckedChange={(checked) => updateSettings("notifications", "pushNotifications", checked)}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="reminderBeforeClass">Recordatorio antes de clase (horas)</Label>
                  <Input
                    id="reminderBeforeClass"
                    type="number"
                    value={settings.notifications.reminderBeforeClass}
                    onChange={(e) => updateSettings("notifications", "reminderBeforeClass", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentReminderDays">Recordatorio de pago (días antes)</Label>
                  <Input
                    id="paymentReminderDays"
                    type="number"
                    value={settings.payments.paymentReminderDays}
                    onChange={(e) => updateSettings("payments", "paymentReminderDays", Number(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Configuración de Seguridad</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Tiempo de sesión (minutos)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => updateSettings("security", "sessionTimeout", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passwordMinLength">Longitud mínima de contraseña</Label>
                  <Input
                    id="passwordMinLength"
                    type="number"
                    value={settings.security.passwordMinLength}
                    onChange={(e) => updateSettings("security", "passwordMinLength", Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Autenticación de Dos Factores</Label>
                    <p className="text-sm text-muted-foreground">
                      Aumenta la seguridad requeriendo un segundo factor de autenticación
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.twoFactorAuth}
                    onCheckedChange={(checked) => updateSettings("security", "twoFactorAuth", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Requerir contraseña fuerte</Label>
                    <p className="text-sm text-muted-foreground">
                      Las contraseñas deben incluir mayúsculas, minúsculas, números y símbolos
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.requireStrongPassword}
                    onCheckedChange={(checked) => updateSettings("security", "requireStrongPassword", checked)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="loginAttempts">Intentos de inicio de sesión permitidos</Label>
                <Input
                  id="loginAttempts"
                  type="number"
                  value={settings.security.loginAttempts}
                  onChange={(e) => updateSettings("security", "loginAttempts", Number(e.target.value))}
                />
                <p className="text-sm text-muted-foreground">
                  Después de este número de intentos fallidos, la cuenta será bloqueada temporalmente
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="h-5 w-5" />
                <span>Apariencia</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="theme">Tema</Label>
                  <Select value={settings.appearance.theme} onValueChange={(value) => updateSettings("appearance", "theme", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Claro</SelectItem>
                      <SelectItem value="dark">Oscuro</SelectItem>
                      <SelectItem value="system">Sistema</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="primaryColor">Color Primario</Label>
                  <Input
                    id="primaryColor"
                    type="color"
                    value={settings.appearance.primaryColor}
                    onChange={(e) => updateSettings("appearance", "primaryColor", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="logo">Logo</Label>
                  <Input
                    id="logo"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onload = (e) => {
                          updateSettings("appearance", "logo", e.target?.result as string)
                        }
                        reader.readAsDataURL(file)
                      }
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="favicon">Favicon</Label>
                  <Input
                    id="favicon"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onload = (e) => {
                          updateSettings("appearance", "favicon", e.target?.result as string)
                        }
                        reader.readAsDataURL(file)
                      }
                    }}
                  />
                </div>
              </div>

              {settings.appearance.logo && (
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 border rounded-lg overflow-hidden">
                    <img
                      src={settings.appearance.logo}
                      alt="Logo preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Vista previa del logo</p>
                    <p className="text-xs text-muted-foreground">
                      Tamaño recomendado: 200x200px
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}