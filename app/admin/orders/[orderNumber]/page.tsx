"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Phone, MapPin, MessageSquare, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { getOrder, updateOrderStatus } from "@/lib/api"
import { formatCurrency } from "@/lib/currency"

interface OrderDetails {
  id: string
  order_number: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  status: string
  total_amount: number
  items: Array<{
    id?: string
    name: string
    price: number
    quantity: number
  }>
  created_at: string
  updated_at?: string
}

export default function OrderDetailPage({ params }: { params: { orderNumber: string } }) {
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [notification, setNotification] = useState<any>(null)

  useEffect(() => {
    fetchOrderDetails()
  }, [params.orderNumber])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      const data = await getOrder(params.orderNumber)
      if (data) {
        setOrder(data)
      } else {
        setOrder(null)
      }
    } catch (error) {
      console.error("Error fetching order details:", error)
      setOrder(null)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateOrderStatus = async (newStatus: string) => {
    if (!order) return

    try {
      setUpdating(true)
      const updatedOrder = await updateOrderStatus(order.order_number, newStatus)

      if (updatedOrder) {
        setOrder({ ...order, status: newStatus })
        setNotification({
          type: "success",
          message: `Order status updated to ${newStatus}`,
        })
      } else {
        throw new Error("Failed to update order status")
      }
    } catch (error) {
      console.error("Error updating order status:", error)
      setNotification({
        type: "error",
        message: "Failed to update order status",
      })
    } finally {
      setUpdating(false)
    }
  }

  const resendNotification = async () => {
    if (!order) return

    try {
      const adminPhone = "+201029699335"
      const message = `🔄 *Order Update - Kabbary Store*

📋 *Order Details:*
Order Number: ${order.order_number}
Status: ${order.status.toUpperCase()}
Total Amount: ${formatCurrency(order.total_amount)}

👤 *Customer:*
Name: ${order.customer_name}
Phone: ${order.customer_phone}
Address: ${order.customer_address}

Please follow up on this order.`

      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/${adminPhone.replace("+", "")}?text=${encodedMessage}`

      window.open(whatsappUrl, "_blank")

      setNotification({
        type: "success",
        message: "WhatsApp notification opened",
      })
    } catch (error) {
      console.error("Error opening WhatsApp:", error)
      setNotification({
        type: "error",
        message: "Failed to open WhatsApp notification",
      })
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      processing: "bg-purple-100 text-purple-800",
      shipped: "bg-black text-white",
      delivered: "bg-black text-white",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Order not found</p>
          <Link href="/admin/orders">
            <Button variant="outline">Back to Orders</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/admin/orders">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Order #{order.order_number}</h1>
            <p className="text-muted-foreground">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        {notification && (
          <Alert
            className={`mb-6 ${notification.type === "success" ? "border-primary bg-primary/5" : "border-destructive bg-destructive/5"}`}
          >
            {notification.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-primary" />
            ) : (
              <AlertCircle className="h-4 w-4 text-destructive" />
            )}
            <AlertDescription className="text-foreground">{notification.message}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-card-foreground">Order Items</span>
                  <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-medium text-card-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity} × {formatCurrency(item.price)}
                      </p>
                    </div>
                    <p className="font-semibold text-card-foreground">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-card-foreground">
                    <span>Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold text-card-foreground">
                    <span>Total</span>
                    <span>{formatCurrency(order.total_amount)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customer Info & Actions */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-medium text-card-foreground">{order.customer_name}</p>
                  {order.customer_email && <p className="text-sm text-muted-foreground">{order.customer_email}</p>}
                </div>

                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-card-foreground">{order.customer_phone}</span>
                </div>

                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                  <div className="text-card-foreground">
                    <p>{order.customer_address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Order Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Update Status</label>
                  <Select value={order.status} onValueChange={handleUpdateOrderStatus} disabled={updating}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button onClick={resendNotification} variant="outline" className="w-full bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send WhatsApp Notification
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
