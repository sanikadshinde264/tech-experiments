import java.awt.*;

public class CheckboxDemo extends Frame{
    public static void main(String[] args){
        CheckboxDemo cbd = new CheckboxDemo();
        CheckboxGroup cbg = new CheckboxGroup();
        Checkbox b1 = new Checkbox("Tea",cbg,false);
        Checkbox b2 = new Checkbox("Coffee",cbg,false);
        Checkbox b3 = new Checkbox("Milk",cbg,false);
        cbd.setSize(500,500);
        b1.setBounds(50,50,100,50);
        b2.setBounds(50,100,100,50);
        b3.setBounds(50,150,100,50);
        cbd.add(b1);
        cbd.add(b2);
        cbd.add(b3);
        cbd.setVisible(true);
    }
}
