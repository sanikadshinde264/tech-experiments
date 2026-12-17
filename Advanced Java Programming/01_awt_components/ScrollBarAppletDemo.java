import java.awt.*;
import java.applet.*;

/*<applet code = "Demo" width=400 height=400>
<\applet>
*/

public class ScrollBarAppletDemo extends Applet{
    public void init(){
        Scrollbar sb1 = new Scrollbar();
        Scrollbar sb2 = new Scrollbar(Scrollbar.VERTICAL);
        Scrollbar sb3 = new Scrollbar(Scrollbar.HORIZONTAL,0,10,0,500);
        int a = sb3.getMaximum();
        System.out.println("Maximum value of scrollbar is:"+a);
        add(sb1);
        add(sb2);
        add(sb3);
    }
}
