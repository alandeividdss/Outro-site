import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { mockAPI } from '../mock';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  Activity,
  Clock,
  TrendingDown
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [statsData, chartDataRes, usersData] = await Promise.all([
          mockAPI.getStats(),
          mockAPI.getChartData(),
          mockAPI.getUsers()
        ]);
        
        setStats(statsData);
        setChartData(chartDataRes);
        // Pegar os 3 usuários mais recentes
        setRecentUsers(usersData.slice(-3).reverse());
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-slate-200 rounded w-24"></div>
                <div className="h-6 bg-slate-200 rounded w-16"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total de Usuários',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'bg-blue-500',
      description: 'Total de usuários registrados'
    },
    {
      title: 'Usuários Ativos',
      value: stats?.activeUsers || 0,
      icon: UserCheck,
      color: 'bg-green-500',
      description: 'Usuários ativos no sistema'
    },
    {
      title: 'Novos Este Mês',
      value: stats?.newUsersThisMonth || 0,
      icon: UserPlus,
      color: 'bg-purple-500',
      description: 'Novos usuários em julho'
    },
    {
      title: 'Total de Sessões',
      value: stats?.totalSessions || 0,
      icon: Activity,
      color: 'bg-orange-500',
      description: 'Sessões registradas'
    },
    {
      title: 'Duração Média',
      value: stats?.avgSessionDuration || '0m',
      icon: Clock,
      color: 'bg-cyan-500',
      description: 'Tempo médio por sessão'
    },
    {
      title: 'Taxa de Rejeição',
      value: stats?.bounceRate || '0%',
      icon: TrendingDown,
      color: 'bg-red-500',
      description: 'Taxa de bounce dos usuários'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Visão geral das métricas do sistema</p>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${stat.color}`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <p className="text-xs text-slate-500">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Gráficos e tabelas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crescimento de usuários */}
        <Card>
          <CardHeader>
            <CardTitle>Crescimento de Usuários</CardTitle>
            <CardDescription>Usuários registrados por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {chartData?.userGrowth?.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">{item.month}</span>
                  <div className="flex items-center gap-2">
                    <div 
                      className="bg-blue-200 h-2 rounded-full" 
                      style={{ width: `${(item.users / 70) * 100}px` }}
                    />
                    <span className="text-sm font-semibold text-slate-900">{item.users}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Usuários recentes */}
        <Card>
          <CardHeader>
            <CardTitle>Usuários Recentes</CardTitle>
            <CardDescription>Últimos usuários registrados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-slate-600">
                        {user.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  <Badge variant={user.status === 'Ativo' ? 'default' : 'secondary'}>
                    {user.role}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Distribuição de roles */}
      <Card>
        <CardHeader>
          <CardTitle>Distribuição de Funções</CardTitle>
          <CardDescription>Distribuição dos usuários por função</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {chartData?.roleDistribution?.map((role, index) => (
              <div key={index} className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-slate-900 mb-1">{role.count}</div>
                <div className="text-sm font-medium text-slate-600 mb-2">{role.role}</div>
                <div className="text-xs text-slate-500">{role.percentage}% do total</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;