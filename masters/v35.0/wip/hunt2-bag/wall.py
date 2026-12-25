# wall.py <folder>: the brightness of the wall beside the door (rows 300 to 650, columns 480 to 600 of a picture 624 wide) in every picture of these films, in numbers (no pictures sent home)
import subprocess,glob,sys
for f in sorted(glob.glob(sys.argv[1]+'/**/*.mp4',recursive=True)):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','crop=120:350:480:300,scale=1:1:flags=area','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    c=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','crop=160:220:260:780,scale=1:1:flags=area','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    print(f.split('/')[-1],'the wall:',' '.join(str(v) for v in b)); print(f.split('/')[-1],'her shirt:',' '.join(str(v) for v in c))
