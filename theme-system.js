/**
 * ThemeSystem - 主题系统类
 * 管理界面的颜色方案和视觉风格
 */
class ThemeSystem {
  constructor() {
    // 白色商业化配色方案
    this.colors = {
      // 主色调
      primary: '#FFFFFF',
      secondary: '#F5F5F5',
      accent: '#2196F3',
      
      // 文字颜色
      textPrimary: '#333333',
      textSecondary: '#666666',
      textHint: '#999999',
      
      // 边框和分割线
      border: '#E0E0E0',
      divider: '#F0F0F0',
      
      // 状态颜色
      success: '#4CAF50',
      warning: '#FF9800',
      error: '#F44336',
      info: '#2196F3',
      
      // 阴影
      shadowSm: '0 2px 4px rgba(0,0,0,0.08)',
      shadowMd: '0 4px 8px rgba(0,0,0,0.12)',
      shadowLg: '0 8px 16px rgba(0,0,0,0.16)',
      
      // 画布背景
      canvasBackground: '#FAFAFA'
    };
  }
  
  /**
   * 应用主题到全局CSS变量
   */
  applyTheme() {
    const root = document.documentElement;
    
    // 设置CSS变量
    root.style.setProperty('--color-primary', this.colors.primary);
    root.style.setProperty('--color-secondary', this.colors.secondary);
    root.style.setProperty('--color-accent', this.colors.accent);
    
    root.style.setProperty('--color-text-primary', this.colors.textPrimary);
    root.style.setProperty('--color-text-secondary', this.colors.textSecondary);
    root.style.setProperty('--color-text-hint', this.colors.textHint);
    
    root.style.setProperty('--color-border', this.colors.border);
    root.style.setProperty('--color-divider', this.colors.divider);
    
    root.style.setProperty('--color-success', this.colors.success);
    root.style.setProperty('--color-warning', this.colors.warning);
    root.style.setProperty('--color-error', this.colors.error);
    root.style.setProperty('--color-info', this.colors.info);
    
    root.style.setProperty('--shadow-sm', this.colors.shadowSm);
    root.style.setProperty('--shadow-md', this.colors.shadowMd);
    root.style.setProperty('--shadow-lg', this.colors.shadowLg);
    
    root.style.setProperty('--canvas-background', this.colors.canvasBackground);
    
    // 更新body背景色
    document.body.style.backgroundColor = this.colors.secondary;
    
    console.log('✓ 主题系统已应用');
  }
  
  /**
   * 更新物理画布背景为浅色
   */
  updateCanvasBackground(canvas) {
    if (!canvas) {
      console.warn('Canvas element not found');
      return;
    }
    
    // 设置画布容器背景
    canvas.style.backgroundColor = this.colors.canvasBackground;
    
    // 如果画布有父容器，也更新父容器
    if (canvas.parentElement) {
      canvas.parentElement.style.backgroundColor = this.colors.secondary;
    }
    
    console.log('✓ 画布背景已更新为浅色');
  }
  
  /**
   * 获取颜色值
   */
  getColor(colorName) {
    return this.colors[colorName] || this.colors.textPrimary;
  }
}

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ThemeSystem;
}
