import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, TrendingUp, HandCoins, AlertCircle } from "lucide-react";

export default function FinanceDashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Finans Özeti</h1>
                <p className="text-muted-foreground mt-2">
                    Bekleyen ödemeler, gelir-gider dengesi ve güncel transfer işlemlerini izleyin.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Aylık Toplam Ciro</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₺245,100</div>
                        <p className="text-xs text-muted-foreground">Geçen aya göre %12.5 artış</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bekleyen Tahsilat</CardTitle>
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₺12,450</div>
                        <p className="text-xs text-orange-600 font-medium whitespace-nowrap overflow-hidden text-ellipsis">24 adet faturada</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Son 24 Saatte İşlem</CardTitle>
                        <CreditCard className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">84</div>
                        <p className="text-xs text-muted-foreground">Toplam: ₺34,200 Hacim</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Eğitmen Hak Edişleri</CardTitle>
                        <HandCoins className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₺84,500</div>
                        <p className="text-xs text-muted-foreground">Ödenecek gün: 15'i</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
