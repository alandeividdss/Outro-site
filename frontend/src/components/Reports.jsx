import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockAPI } from '../mock';
import { 
  Download, 
  Calendar, 
  TrendingUp, 
  Users, 
  Activity,
  BarChart3
} from 'lucide-react';

const Reports = () => {
  const [chartData, setChartData] = useState(null);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('last7days');

  useEffect(() => {
    loadReportData();
  }, [selectedPeriod]);

  const loadReportData = async () => {
    setLoading(true);
    try {
      const [chartDataRes, statsData, usersData] = await Promise.all([
        mockAPI.getChartData(),
        mockAPI.getStats(),
        mockAPI.getUsers()
      ]);
      
      setChartData(chartDataRes);
      setStats(statsData);
      setUsers(usersData);
    } catch (error) {
      console.error('Erro ao carregar relatórios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = (type) => {
    // Simular exportação
    const data = {
      period: selectedPeriod,
      generated: new Date().toISOString(),
      stats,
      users: users.length,
      chartData
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-${type}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 rounded w-48"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Calcular métricas adicionais
  const activeUsersPercentage = stats ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0;
  const inactiveUsers = stats ? stats.totalUsers - stats.activeUsers : 0;
  const growthRate = chartData?.userGrowth ? 
    Math.round(((chartData.userGrowth[6].users - chartData.userGrowth[5].users) / chartData.userGrowth[5].users) * 100) : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Relatórios</h1>
          <p className="text-slate-600">Análises e métricas detalhadas</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last7days">Últimos 7 dias</SelectItem>
              <SelectItem value="last30days">Últimos 30 dias</SelectItem>
              <SelectItem value="last90days">Últimos 90 dias</SelectItem>
              <SelectItem value="thisyear">Este ano</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            onClick={() => handleExport('completo')}
            variant="outline"
            className="gap-2"
          >
            <Download size={16} />
            Exportar
          </Button>
        </div>
      </div>

      {/* Cards de métricas principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Atividade</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeUsersPercentage}%</div>
            <p className="text-xs text-slate-500">
              {stats?.activeUsers} de {stats?.totalUsers} usuários ativos
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crescimento</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{growthRate}%</div>
            <p className="text-xs text-slate-500">Em relação ao mês anterior</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuários Inativos</CardTitle>
            <Users className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inactiveUsers}</div>
            <p className="text-xs text-slate-500">Necessitam reengajamento</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessões Totais</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalSessions}</div>
            <p className="text-xs text-slate-500">Média de {stats?.avgSessionDuration}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de crescimento mensal */}
        <Card>
          <CardHeader>
            <CardTitle>Crescimento Mensal de Usuários</CardTitle>
            <CardDescription>Evolução do número de usuários registrados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {chartData?.userGrowth?.map((item, index) => {
                const prevMonth = index > 0 ? chartData.userGrowth[index - 1].users : 0;
                const growth = prevMonth > 0 ? ((item.users - prevMonth) / prevMonth) * 100 : 0;
                
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <div className="font-medium text-slate-900">{item.month}</div>
                      <div className="text-sm text-slate-500">
                        {growth > 0 && `+${growth.toFixed(1)}%`}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div 
                        className="bg-blue-500 h-3 rounded-full transition-all duration-500" 
                        style={{ width: `${(item.users / 70) * 120}px` }}
                      />
                      <span className="text-lg font-bold text-slate-900 min-w-[2rem]">
                        {item.users}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Distribuição por função */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Função</CardTitle>
            <CardDescription>Análise de usuários por nível de acesso</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {chartData?.roleDistribution?.map((role, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{role.role}</Badge>
                      <span className="text-sm text-slate-600">
                        {role.count} usuários
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-900">
                      {role.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-slate-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${role.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Relatórios rápidos */}
      <Card>
        <CardHeader>
          <CardTitle>Relatórios Rápidos</CardTitle>
          <CardDescription>Exportar relatórios específicos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              onClick={() => handleExport('usuarios')}
              className="justify-start gap-2 h-auto p-4"
            >
              <Users size={20} />
              <div className="text-left">
                <div className="font-medium">Relatório de Usuários</div>
                <div className="text-xs text-slate-500">Lista completa com detalhes</div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              onClick={() => handleExport('atividade')}
              className="justify-start gap-2 h-auto p-4"
            >
              <Activity size={20} />
              <div className="text-left">
                <div className="font-medium">Atividade do Sistema</div>
                <div className="text-xs text-slate-500">Sessões e engajamento</div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              onClick={() => handleExport('crescimento')}
              className="justify-start gap-2 h-auto p-4"
            >
              <TrendingUp size={20} />
              <div className="text-left">
                <div className="font-medium">Análise de Crescimento</div>
                <div className="text-xs text-slate-500">Tendências e projeções</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;