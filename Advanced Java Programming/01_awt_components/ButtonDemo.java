import java.awt.*;

public class ButtonDemo extends Frame{
    public ButtonDemo(){
        Button b1 = new Button("submit");
        Button b2 = new Button("next");
        b1.setBounds(50,50,100,50);
        b2.setBounds(50,150,100,50);
        this.add(b1);
        this.add(b2);
        this.setSize(500,1000);
        this.setVisible(true);
        this.setLayout(null);
    }
    public static void main(String[] args){
        ButtonDemo bd=new ButtonDemo();
    }
}
